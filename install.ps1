<#
.SYNOPSIS
    Prompt Talisman Skill Installer (Windows PowerShell)
.DESCRIPTION
    Downloads and installs one or all skills from 2399087410/prompt-talisman-skill without requiring Node.js or git.
.EXAMPLE
    irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1 | iex
.EXAMPLE
    & ([scriptblock]::Create((irm https://raw.githubusercontent.com/2399087410/prompt-talisman-skill/main/install.ps1))) -Skill talisman -Global -Client claude
#>
[CmdletBinding()]
param(
    [string]$Skill = $(if ($env:TALISMAN_SKILL) { $env:TALISMAN_SKILL } else { 'talisman' }),
    [switch]$Global = $(if ($env:TALISMAN_GLOBAL -in @('1', 'true', 'TRUE')) { $true } else { $false }),
    [ValidateSet('universal', 'antigravity', 'claude', 'cursor', 'codex', 'gemini')]
    [string]$Client = $(if ($env:TALISMAN_CLIENT) { $env:TALISMAN_CLIENT } else { 'universal' }),
    [string]$Target = $env:TALISMAN_TARGET,
    [switch]$List
)

$ErrorActionPreference = 'Stop'

$Repo = '2399087410/prompt-talisman-skill'
$Branch = 'main'
$ArchiveUrl = "https://github.com/$Repo/archive/refs/heads/$Branch.zip"

if ($Skill -ne 'all' -and $Skill -notmatch '^[a-z0-9-]+$') {
    throw "Invalid skill name '$Skill'. Use lowercase letters, numbers, and hyphens only (or 'all')."
}

function Resolve-DestRoot {
    if ($Target) {
        return $Target
    }

    $homeDir = $HOME
    switch ($Client) {
        'universal'   { if ($Global) { return Join-Path $homeDir '.agents\skills' } else { return '.agents\skills' } }
        'antigravity' { if ($Global) { return Join-Path $homeDir '.gemini\config\skills' } else { return '.agents\skills' } }
        'claude'      { if ($Global) { return Join-Path $homeDir '.claude\skills' } else { return '.claude\skills' } }
        'cursor'      { if ($Global) { return Join-Path $homeDir '.cursor\skills' } else { return '.cursor\skills' } }
        'codex'       { if ($Global) { return Join-Path $homeDir '.codex\skills' } else { return '.agents\skills' } }
        'gemini'      { if ($Global) { return Join-Path $homeDir '.gemini\skills' } else { return '.gemini\skills' } }
    }
}

$tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("prompt-talisman-" + [System.Guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $tmpDir -Force | Out-Null

try {
    $zipPath = Join-Path $tmpDir 'repo.zip'
    Write-Host "Downloading $Repo ($Branch)..."
    Invoke-WebRequest -Uri $ArchiveUrl -OutFile $zipPath -UseBasicParsing
    Expand-Archive -Path $zipPath -DestinationPath $tmpDir -Force

    $extractedRoot = Get-ChildItem -Path $tmpDir -Directory | Select-Object -First 1
    if (-not $extractedRoot) {
        throw 'Failed to locate extracted repository directory.'
    }

    $srcSkillsDir = Join-Path $extractedRoot.FullName 'skills'
    if (-not (Test-Path $srcSkillsDir)) {
        throw 'Could not locate skills/ directory in downloaded archive.'
    }

    $available = Get-ChildItem -Path $srcSkillsDir -Directory | Where-Object {
        Test-Path (Join-Path $_.FullName 'SKILL.md')
    }

    if ($List) {
        Write-Host "Available skills in ${Repo}:"
        foreach ($item in $available) {
            Write-Host "  - $($item.Name)"
        }
        return
    }

    $destRoot = Resolve-DestRoot
    New-Item -ItemType Directory -Path $destRoot -Force | Out-Null

    $toInstall = if ($Skill -eq 'all') {
        $available
    } else {
        $match = $available | Where-Object { $_.Name -eq $Skill }
        if (-not $match) {
            $names = ($available | ForEach-Object { $_.Name }) -join ', '
            throw "Skill '$Skill' not found. Available skills: $names"
        }
        @($match)
    }

    foreach ($item in $toInstall) {
        $dest = Join-Path $destRoot $item.Name
        if (Test-Path $dest) {
            Remove-Item -Path $dest -Recurse -Force
        }
        Copy-Item -Path $item.FullName -Destination $dest -Recurse -Force
        Write-Host "Installed '$($item.Name)' -> $dest"
    }

    Write-Host "Done! Invoke /$Skill in your AI agent to get started."
}
finally {
    if (Test-Path $tmpDir) {
        Remove-Item -Path $tmpDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}
