/* Ascend Tweaker - extended module catalog (terminal build) */
(function () {
  const P = (path, val, data, type = 'REG_DWORD') =>
    `reg add "${path}" /v ${val} /t ${type} /d ${data} /f`
  const PD = (path, val) => `reg delete "${path}" /v ${val} /f`
  const T = (id, category, name, description, apply, revert, extra = {}) =>
    ({ id, category, name, description, type: 'toggle', apply, revert, ...extra })
  const A = (id, category, name, description, apply, actionLabel = 'Run', extra = {}) =>
    ({ id, category, name, description, type: 'action', actionLabel, apply, ...extra })
  const RT = (id, cat, name, desc, path, val, on, off, type = 'REG_DWORD', extra = {}) =>
    T(id, cat, name, desc, P(path, val, on, type), P(path, val, off, type), extra)
  const SVC = (id, cat, name, desc, svc, start = 'Automatic') =>
    T(id, cat, name, desc,
      `Stop-Service -Name ${svc} -Force -ErrorAction SilentlyContinue; Set-Service -Name ${svc} -StartupType Disabled`,
      `Set-Service -Name ${svc} -StartupType ${start}; Start-Service -Name ${svc} -ErrorAction SilentlyContinue`,
      { level: 'Advanced', impact: 'High' })
  const TASK = (id, cat, name, desc, tn) =>
    T(id, cat, name, desc,
      `schtasks /Change /TN "${tn}" /Disable /F`,
      `schtasks /Change /TN "${tn}" /Enable /F`,
      { level: 'Advanced', impact: 'Medium' })
  const PC = (id, cat, name, desc, setting, on, off, extra = {}) =>
    T(id, cat, name, desc,
      `powercfg /setacvalueindex SCHEME_CURRENT ${setting} ${on}; powercfg /setdcvalueindex SCHEME_CURRENT ${setting} ${on}; powercfg /setactive SCHEME_CURRENT`,
      `powercfg /setacvalueindex SCHEME_CURRENT ${setting} ${off}; powercfg /setdcvalueindex SCHEME_CURRENT ${setting} ${off}; powercfg /setactive SCHEME_CURRENT`,
      extra)
  const REG_ADV = String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced`
  const REG_CDM = String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\ContentDeliveryManager`
  const REG_POL = String.raw`HKCU\Software\Policies\Microsoft\Windows\Explorer`
  const REG_PERF = String.raw`HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile`
  const REG_CONSENT = String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\CapabilityAccessManager\ConsentStore`

  const EXTRA = [
    /* ===================== CPU / PROCESSOR ===================== */
    PC('cpu_core_parking_ac', 'cpu', 'Unlock core parking (AC)', 'Forces minimum core count on AC power.', 'SUB_PROCESSOR CPMINCORES 100', 'SUB_PROCESSOR CPMINCORES 0', { level: 'Advanced', impact: 'High' }),
    PC('cpu_core_parking_dc', 'cpu', 'Unlock core parking (DC)', 'Forces minimum core count on battery.', 'SUB_PROCESSOR CPMINCORES 100', 'SUB_PROCESSOR CPMINCORES 0', { level: 'Advanced', impact: 'Medium' }),
    PC('cpu_min_state_ac', 'cpu', 'Min CPU state 100% (AC)', 'Keeps clock speed pinned high while plugged in.', 'SUB_PROCESSOR PROCTHROTTLEMIN 100', 'SUB_PROCESSOR PROCTHROTTLEMIN 5', { level: 'Advanced', impact: 'High' }),
    PC('cpu_min_state_dc', 'cpu', 'Min CPU state 100% (DC)', 'Keeps clock speed pinned high on battery.', 'SUB_PROCESSOR PROCTHROTTLEMIN 100', 'SUB_PROCESSOR PROCTHROTTLEMIN 5', { level: 'Advanced', impact: 'Medium' }),
    PC('cpu_max_freq_ac', 'cpu', 'Unlock max CPU frequency (AC)', 'Removes processor frequency cap on AC.', 'SUB_PROCESSOR PROCFREQMAX 100', 'SUB_PROCESSOR PROCFREQMAX 0', { level: 'Basic', impact: 'Low' }),
    PC('cpu_boost_aggressive', 'cpu', 'Aggressive CPU boost', 'Raises processor boost responsiveness.', 'SUB_PROCESSOR PERFBOOSTMODE 2', 'SUB_PROCESSOR PERFBOOSTMODE 1', { level: 'Advanced', impact: 'High' }),
    PC('cpu_cooling_active', 'cpu', 'Active cooling policy', 'Fans ramp up before throttling clocks.', 'SUB_PROCESSOR SYSCOOLPOL 1', 'SUB_PROCESSOR SYSCOOLPOL 0', { level: 'Advanced', impact: 'Medium' }),
    PC('cpu_throttle_min_ac', 'cpu', 'Min processor throttle 100% (AC)', 'Prevents deep processor performance limiting.', 'SUB_PROCESSOR PROCTHROTTLEMIN 100', 'SUB_PROCESSOR PROCTHROTTLEMIN 0', { level: 'Advanced', impact: 'High' }),
    T('cpu_disable_memory_compression', 'cpu', 'Disable memory compression', 'Turns off compressed memory store; uses more RAM but less CPU.', 'Disable-MMAgent -MemoryCompression', 'Enable-MMAgent -MemoryCompression', { level: 'Advanced', impact: 'High' }),
    RT('cpu_disable_heap_trim', 'cpu', 'Disable automatic working set trim', 'Stops Windows from aggressively trimming process memory.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management`, 'DisableProcessWorkingSetTrim', 1, 0, 'REG_DWORD', { level: 'Advanced', impact: 'Medium' }),
    T('cpu_priority_short', 'cpu', 'Short quantum, foreground boost', 'Favors foreground responsiveness over background throughput.', 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 26 /f', 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 2 /f', { level: 'Advanced', impact: 'Medium' }),
    T('cpu_clear_pagefile_shutdown', 'cpu', 'Clear pagefile at shutdown', 'Wipes pagefile contents on shutdown for privacy at a shutdown cost.', 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management" /v ClearPageFileAtShutdown /t REG_DWORD /d 1 /f', 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management" /v ClearPageFileAtShutdown /t REG_DWORD /d 0 /f', { level: 'Advanced', impact: 'Medium' }),
    RT('cpu_disable_prefetcher', 'cpu', 'Disable prefetcher', 'Stops NTFS prefetch trace generation.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management\PrefetchParameters`, 'EnablePrefetcher', 0, 3, 'REG_DWORD', { level: 'Advanced', impact: 'Medium' }),
    RT('cpu_disable_boot_prefetch', 'cpu', 'Disable boot prefetch', 'Disables boot-time prefetching.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management\PrefetchParameters`, 'EnableBootInitiation', 0, 1, 'REG_DWORD', { level: 'Advanced', impact: 'Low' }),
    A('cpu_probe_specs', 'cpu', 'Read CPU details', 'Prints processor name, cores and max clock.', 'Get-CimInstance Win32_Processor | ForEach-Object { Write-Output ($_.Name + " | Cores:" + $_.NumberOfCores + " | Threads:" + $_.NumberOfLogicalProcessors + " | " + $_.MaxClockSpeed + " MHz") }', 'Query', { impact: 'Low' }),
    A('cpu_probe_load', 'cpu', 'Top CPU processes', 'Lists the 10 processes using the most CPU time.', 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10 Name,Id,CPU | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    T('cpu_disable_smt_bias', 'cpu', 'Thread scheduler: physical cores first', 'Biases the scheduler toward physical cores where available.', 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v CoreReservation /t REG_DWORD /d 1 /f', 'reg delete "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v CoreReservation /f', { level: 'Advanced', impact: 'Medium' }),

    /* ===================== MEMORY ===================== */
    RT('mem_large_system_cache', 'memory', 'Large system cache', 'Allocates more RAM to the system file cache.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management`, 'LargeSystemCache', 1, 0),
    RT('mem_lock_kernel', 'memory', 'Keep kernel in physical RAM', 'Prevents paging out kernel-mode code for lower latency.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Memory Management`, 'DisablePagingExecutive', 1, 0, 'REG_DWORD', { level: 'Advanced', impact: 'Medium' }),
    T('mem_system_managed_pagefile', 'memory', 'System-managed pagefile', 'Restores Windows automatic pagefile sizing.', 'wmic computersystem set AutomaticManagedPagefile=True', 'wmic computersystem set AutomaticManagedPagefile=False', { level: 'Advanced', impact: 'Medium' }),
    A('mem_probe', 'memory', 'Read memory modules', 'Prints installed RAM capacity, speed and slots.', 'Get-CimInstance Win32_PhysicalMemory | ForEach-Object { Write-Output ("Slot " + $_.DeviceLocator + " | " + [math]::Round($_.Capacity/1GB,1) + " GB | " + $_.Speed + " MHz") }; $t=(Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory; Write-Output ("TOTAL: " + [math]::Round($t/1GB,1) + " GB")', 'Query', { impact: 'Low' }),
    A('mem_top', 'memory', 'Top memory processes', 'Lists the 10 processes with the largest working set.', 'Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 10 Name,Id,@{n="MB";e={[math]::Round($_.WorkingSet64/1MB,1)}} | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    RT('mem_enable_seh_validation', 'memory', 'Enable SEH chain validation', 'Hardens exception handling against stack overwrite exploits.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Kernel`, 'DisableExceptionChainValidation', 0, 1, 'REG_DWORD', { level: 'Advanced', impact: 'Low' }),

    /* ===================== POWER ===================== */
    T('power_high_performance', 'power', 'Activate High Performance plan', 'Switches to the built-in High Performance power scheme.', 'powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c', 'powercfg /setactive 381b4222-f694-41f0-9685-ff5bb260df2e', { level: 'Basic', impact: 'High' }),
    T('power_balanced', 'power', 'Activate Balanced plan', 'Restores the default Balanced power scheme.', 'powercfg /setactive 381b4222-f694-41f0-9685-ff5bb260df2e', 'powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c', { level: 'Simple', impact: 'Medium' }),
    T('power_saver', 'power', 'Activate Power Saver plan', 'Switches to the low-power scheme.', 'powercfg /setactive a1841308-3541-4fab-bc81-f71556f20b4a', 'powercfg /setactive 381b4222-f694-41f0-9685-ff5bb260df2e', { level: 'Simple', impact: 'Medium' }),
    PC('power_usb_selective_suspend_ac', 'power', 'Disable USB selective suspend (AC)', 'Prevents USB ports from powering down on AC.', '50b3f572-f5bf-4e88-a00e-f8318de1d90b 2a441d58-adc6-4e9c-a248-532bbc421ccd 0', '50b3f572-f5bf-4e88-a00e-f8318de1d90b 2a441d58-adc6-4e9c-a248-532bbc421ccd 1', { level: 'Basic', impact: 'Low' }),
    PC('power_pcie_aspm_ac', 'power', 'Disable PCIe ASPM (AC)', 'Disables PCIe link power management on AC.', '13d3c48b-a4bf-4101-9914-98cc7bb0c552 268be5cc-a5ab-415c-b910-8b687f97baf4 0', '13d3c48b-a4bf-4101-9914-98cc7bb0c552 268be5cc-a5ab-415c-b910-8b687f97baf4 3', { level: 'Advanced', impact: 'Medium' }),
    PC('power_pcie_aspm_dc', 'power', 'Disable PCIe ASPM (DC)', 'Disables PCIe link power management on battery.', '13d3c48b-a4bf-4101-9914-98cc7bb0c552 268be5cc-a5ab-415c-b910-8b687f97baf4 0', '13d3c48b-a4bf-4101-9914-98cc7bb0c552 268be5cc-a5ab-415c-b910-8b687f97baf4 3', { level: 'Advanced', impact: 'Low' }),
    PC('power_disk_timeout_ac', 'power', 'Never turn off disks (AC)', 'Stops drives from spinning down on AC.', 'SUB_DISK DISKIDLE 0', 'SUB_DISK DISKIDLE 600', { level: 'Basic', impact: 'Low' }),
    PC('power_disk_timeout_dc', 'power', 'Never turn off disks (DC)', 'Stops drives from spinning down on battery.', 'SUB_DISK DISKIDLE 0', 'SUB_DISK DISKIDLE 600', { level: 'Basic', impact: 'Low' }),
    PC('power_display_timeout_ac', 'power', 'Never turn off display (AC)', 'Keeps the screen on indefinitely on AC.', 'SUB_VIDEO VIDEOIDLE 0', 'SUB_VIDEO VIDEOIDLE 600', { level: 'Simple', impact: 'Low' }),
    PC('power_sleep_timeout_ac', 'power', 'Never sleep (AC)', 'Disables automatic sleep on AC power.', 'SUB_SLEEP STANDBYIDLE 0', 'SUB_SLEEP STANDBYIDLE 900', { level: 'Basic', impact: 'Medium' }),
    PC('power_sleep_timeout_dc', 'power', 'Never sleep (DC)', 'Disables automatic sleep on battery.', 'SUB_SLEEP STANDBYIDLE 0', 'SUB_SLEEP STANDBYIDLE 900', { level: 'Basic', impact: 'Low' }),
    PC('power_hibernate_timeout', 'power', 'Disable automatic hibernate', 'Removes automatic hibernate timers.', 'SUB_SLEEP HIBERNATEIDLE 0', 'SUB_SLEEP HIBERNATEIDLE 1800', { level: 'Basic', impact: 'Medium' }),
    PC('power_lid_action', 'power', 'Do nothing when closing lid', 'Keeps the PC running when the lid is closed.', 'SUB_SLEEP LIDCLOSEACTION 0', 'SUB_SLEEP LIDCLOSEACTION 1', { level: 'Advanced', impact: 'High' }),
    PC('power_button_action', 'power', 'Do nothing on power button', 'Prevents accidental shutdown from the power button.', 'SUB_SLEEP PBUTTONACTION 0', 'SUB_SLEEP PBUTTONACTION 3', { level: 'Advanced', impact: 'High' }),
    A('power_delete_ultimate_plan', 'power', 'Delete Ultimate Performance plan', 'Removes the hidden Ultimate Performance power scheme.', 'powercfg -delete e9a42b02-d5df-448d-aa00-03f14749eb61', 'Delete', { level: 'Advanced', impact: 'Medium' }),
    A('power_report', 'power', 'Generate power report', 'Writes powercfg-report.html to the user profile.', 'powercfg /systempowerreport /output "$env:USERPROFILE\\ascend-power-report.html"; Write-Output "Saved: $env:USERPROFILE\\ascend-power-report.html"', 'Generate', { impact: 'Low' }),

    /* ===================== DISK / STORAGE ===================== */
    T('disk_enable_trim', 'disk', 'Enable TRIM (SSD)', 'Ensures TRIM is active for solid-state drives.', 'fsutil behavior set DisableDeleteNotify 0', 'fsutil behavior set DisableDeleteNotify 1', { level: 'Basic', impact: 'Medium' }),
    T('disk_disable_last_access', 'disk', 'Disable NTFS last access timestamps', 'Reduces metadata writes on every file read.', 'fsutil behavior set disablelastaccess 1', 'fsutil behavior set disablelastaccess 0', { level: 'Advanced', impact: 'Low' }),
    T('disk_mft_zone', 'disk', 'Expand NTFS MFT zone', 'Reserves more space for the Master File Table.', 'fsutil behavior set mftzone 2', 'fsutil behavior set mftzone 1', { level: 'Advanced', impact: 'Low' }),
    T('disk_disable_8dot3', 'disk', 'Disable 8.3 short filenames', 'Stops generating legacy short names on NTFS volumes.', 'fsutil behavior set disable8dot3 1', 'fsutil behavior set disable8dot3 0', { level: 'Advanced', impact: 'Low' }),
    T('disk_disable_ntfs_compression', 'disk', 'Disable NTFS compression', 'Prevents transparent NTFS compression overhead.', 'fsutil behavior set disablecompression 1', 'fsutil behavior set disablecompression 0', { level: 'Advanced', impact: 'Low' }),
    T('disk_disable_ntfs_encryption', 'disk', 'Disable NTFS encryption', 'Prevents transparent EFS encryption overhead.', 'fsutil behavior set disableencryption 1', 'fsutil behavior set disableencryption 0', { level: 'Advanced', impact: 'Low' }),
    T('disk_disable_defrag_schedule', 'disk', 'Disable scheduled defragmentation', 'Stops the weekly automatic defrag task.', 'schtasks /Change /TN "Microsoft\\Windows\\Defrag\\ScheduledDefrag" /Disable /F', 'schtasks /Change /TN "Microsoft\\Windows\\Defrag\\ScheduledDefrag" /Enable /F', { level: 'Advanced', impact: 'Medium' }),
    RT('disk_disable_storage_sense', 'disk', 'Disable Storage Sense', 'Stops automatic cleanup of downloads and temp files.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\StorageSense\Parameters\StoragePolicy`, '01', 0, 1),
    RT('disk_disable_thumbnail_cache', 'disk', 'Disable thumbnail caching', 'Prevents Explorer from writing thumbnail cache files.', REG_ADV, 'DisableThumbnailCache', 1, 0, 'REG_DWORD', { level: 'Basic', impact: 'Low' }),
    A('disk_scan_health', 'disk', 'Check disk health', 'Prints physical disk media health status.', 'Get-PhysicalDisk | Select-Object FriendlyName,MediaType,HealthStatus,@{n="GB";e={[math]::Round($_.Size/1GB,0)}} | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    A('disk_scan_c', 'disk', 'Scan C: for errors', 'Runs chkdsk in read-only scan mode.', 'chkdsk C: /scan', 'Scan', { level: 'Advanced', impact: 'Medium' }),
    A('disk_optimize', 'disk', 'Optimize drives', 'Runs Windows Optimize-Drives on all fixed volumes.', 'Optimize-Volume -DriveLetter (Get-Volume | Where-Object DriveType -eq Fixed | Select-Object -ExpandProperty DriveLetter) -ReTrim -ErrorAction SilentlyContinue; Write-Output "Optimize complete"', 'Run', { level: 'Advanced', impact: 'Medium' }),
    A('disk_cleanmgr', 'disk', 'Open Disk Cleanup', 'Starts the Disk Cleanup wizard.', 'Start-Process cleanmgr.exe', 'Open', { impact: 'Low' }),
    A('disk_clear_windows_old', 'disk', 'Remove Windows.old', 'Deletes the previous Windows installation (not reversible).', 'takeown /f "C:\\Windows.old" /r /d y > $null 2>&1; icacls "C:\\Windows.old" /grant administrators:F /t > $null 2>&1; Remove-Item "C:\\Windows.old" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output "Windows.old cleanup done"', 'Delete', { level: 'Advanced', impact: 'High', locked: true }),
    A('disk_clear_minidumps', 'disk', 'Clear crash dumps', 'Deletes minidump and MEMORY.DMP files.', 'Remove-Item "C:\\Windows\\Minidump\\*" -Force -ErrorAction SilentlyContinue; Remove-Item "C:\\Windows\\MEMORY.DMP" -Force -ErrorAction SilentlyContinue; Write-Output "Crash dumps cleared"', 'Clear', { level: 'Advanced', impact: 'Low' }),

    /* ===================== VISUAL / DESKTOP ===================== */
    RT('vis_hide_search_box', 'visual', 'Hide taskbar search box', 'Removes the search field from the taskbar.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Search`, 'SearchboxTaskbarMode', 0, 2),
    RT('vis_search_icon', 'visual', 'Taskbar search: icon only', 'Shows a compact search icon.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Search`, 'SearchboxTaskbarMode', 1, 2),
    RT('vis_hide_task_view', 'visual', 'Hide Task View button', 'Removes the Task View icon from the taskbar.', REG_ADV, 'ShowTaskViewButton', 0, 1),
    RT('vis_hide_copilot_btn', 'visual', 'Hide Copilot button', 'Removes Copilot from the taskbar.', REG_ADV, 'ShowCopilotButton', 0, 1, 'REG_DWORD', { level: 'Simple' }),
    RT('vis_hide_chat_btn', 'visual', 'Hide Chat / Teams icon', 'Removes the chat icon from the taskbar.', REG_ADV, 'TaskbarMn', 0, 1),
    RT('vis_small_taskbar_icons', 'visual', 'Small taskbar buttons', 'Uses compact taskbar icons (classic sizing).', REG_ADV, 'TaskbarSmallIcons', 1, 0),
    RT('vis_hide_desktop_icons', 'visual', 'Hide desktop icons', 'Hides all desktop shortcuts and files.', REG_ADV, 'HideIcons', 1, 0),
    RT('vis_disable_peek', 'visual', 'Disable Aero Peek', 'Removes the Show Desktop preview hover.', REG_ADV, 'DisablePreviewDesktop', 1, 0),
    RT('vis_disable_snap_assist', 'visual', 'Disable Snap Assist', 'Stops Windows from suggesting snap layouts.', String.raw`HKCU\Control Panel\Desktop`, 'WindowArrangementActive', '0', '1', 'REG_SZ'),
    RT('vis_disable_snap_flyout', 'visual', 'Disable Snap Layouts flyout', 'Removes the layout popup on maximize hover.', REG_ADV, 'EnableSnapAssistFlyout', 0, 1),
    RT('vis_disable_toasts', 'visual', 'Disable toast notifications', 'Stops Windows notification popups.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\PushNotifications`, 'ToastEnabled', 0, 1),
    RT('vis_disable_notification_center', 'visual', 'Disable Notification Center', 'Turns off the notification panel.', REG_POL, 'DisableNotificationCenter', 1, 0),
    RT('vis_disable_listview_shadow', 'visual', 'Disable icon label shadows', 'Removes desktop text shadows.', REG_ADV, 'ListviewShadow', 0, 1),
    RT('vis_disable_font_smoothing', 'visual', 'Disable font smoothing', 'Turns off font antialiasing.', String.raw`HKCU\Control Panel\Desktop`, 'FontSmoothing', '0', '2', 'REG_SZ', { level: 'Advanced', impact: 'Low' }),
    RT('vis_disable_balloon_tips', 'visual', 'Disable balloon tips', 'Removes tray balloon notifications.', REG_ADV, 'BalloonTips', 0, 1),
    RT('vis_disable_thumbnails', 'visual', 'Disable taskbar thumbnails', 'Turns off live window preview thumbnails.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Taskband`, 'NumThumbnails', 0, 1),
    RT('vis_show_status_bar', 'visual', 'Explorer status bar', 'Shows the bottom status bar in File Explorer.', REG_ADV, 'ShowStatusBar', 1, 0),
    RT('vis_full_path_title', 'visual', 'Full path in Explorer title', 'Shows the full folder path instead of the folder name.', REG_ADV, 'FullPath', 1, 0),
    RT('vis_open_to_this_pc', 'visual', 'Open Explorer to This PC', 'Starts File Explorer at This PC instead of Quick Access.', REG_ADV, 'LaunchTo', 1, 2),
    RT('vis_hide_recent', 'visual', 'Hide recent files in Explorer', 'Removes the Recent section from Quick Access.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer`, 'ShowRecent', 0, 1),
    RT('vis_hide_frequent', 'visual', 'Hide frequent folders', 'Removes frequently used folders from Quick Access.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer`, 'ShowFrequent', 0, 1),
    A('vis_wallpaper_black', 'visual', 'Set solid black wallpaper', 'Clears the desktop background to pure black.', 'reg add "HKCU\\Control Panel\\Desktop" /v WallPaper /t REG_SZ /d "" /f; RUNDLL32.EXE user32.dll,UpdatePerUserSystemParameters', 'Apply', { impact: 'Low' }),

    /* ===================== SERVICES ===================== */
    SVC('svc_spooler', 'services', 'Disable Print Spooler', 'Stops the print spooler service (disable if no printer).', 'Spooler'),
    SVC('svc_fax', 'services', 'Disable Fax service', 'Stops the legacy fax service.', 'Fax', 'Manual'),
    SVC('svc_remote_registry', 'services', 'Disable Remote Registry', 'Blocks remote editing of the Windows registry.', 'RemoteRegistry', 'Manual'),
    SVC('svc_winrm', 'services', 'Disable WinRM', 'Stops Windows Remote Management listener.', 'WinRM', 'Manual'),
    SVC('svc_ssdp', 'services', 'Disable SSDP Discovery', 'Disables network discovery broadcasts.', 'SSDPSRV', 'Manual'),
    SVC('svc_upnp', 'services', 'Disable UPnP Device Host', 'Stops UPnP device hosting.', 'upnphost', 'Manual'),
    SVC('svc_fdphost', 'services', 'Disable Function Discovery Host', 'Stops network function discovery.', 'fdPHost', 'Manual'),
    SVC('svc_fdrespub', 'services', 'Disable Function Discovery Publication', 'Stops publishing this PC to the network.', 'FDResPub', 'Manual'),
    SVC('svc_wmpnet', 'services', 'Disable Media Player Sharing', 'Stops Windows Media Player network sharing.', 'WMPNetworkSvc', 'Manual'),
    SVC('svc_xblauth', 'services', 'Disable Xbox Live Auth', 'Stops Xbox Live authentication service.', 'XblAuthManager', 'Manual'),
    SVC('svc_xblgamesave', 'services', 'Disable Xbox Game Save', 'Stops Xbox cloud save sync service.', 'XblGameSave', 'Manual'),
    SVC('svc_xboxnet', 'services', 'Disable Xbox Network', 'Stops Xbox networking service.', 'XboxNetApiSvc', 'Manual'),
    SVC('svc_xboxgip', 'services', 'Disable Xbox Input', 'Stops Xbox controller input service.', 'XboxGipSvc', 'Manual'),
    SVC('svc_wpn', 'services', 'Disable Push Notifications', 'Stops WPN push notification service.', 'WpnService', 'Automatic'),
    SVC('svc_maps', 'services', 'Disable Offline Maps', 'Stops the offline maps broker.', 'MapsBroker', 'Manual'),
    SVC('svc_onesync', 'services', 'Disable OneSync', 'Stops Mail/Calendar/Contacts sync service.', 'OneSyncSvc', 'Manual'),
    SVC('svc_dps', 'services', 'Disable Diagnostic Policy', 'Stops the Diagnostic Policy Service.', 'DPS', 'Automatic'),
    SVC('svc_pca', 'services', 'Disable Compatibility Assistant', 'Stops the Program Compatibility Assistant service.', 'PcaSvc', 'Automatic'),
    SVC('svc_tapi', 'services', 'Disable Telephony', 'Stops legacy telephony service.', 'TapiSrv', 'Manual'),
    SVC('svc_retaildemo', 'services', 'Disable Retail Demo', 'Stops the Retail Demo Service.', 'RetailDemo', 'Manual'),
    SVC('svc_bth', 'services', 'Disable Bluetooth Support', 'Stops Bluetooth support (only if unused).', 'BthServ', 'Automatic'),
    SVC('svc_insight', 'services', 'Disable Windows Insights', 'Stops the Windows Insights telemetry helper.', 'wisvc', 'Manual'),

    /* ===================== SCHEDULED TASKS ===================== */
    TASK('task_compat_appraiser', 'services', 'Disable Compatibility Appraiser', 'Stops application compatibility telemetry scans.', 'Microsoft\\Windows\\Application Experience\\Microsoft Compatibility Appraiser'),
    TASK('task_program_data', 'services', 'Disable Program Data Updater', 'Stops collecting installed program inventory.', 'Microsoft\\Windows\\Application Experience\\ProgramDataUpdater'),
    TASK('task_autochk_proxy', 'services', 'Disable Autochk Proxy', 'Stops disk check result reporting.', 'Microsoft\\Windows\\Autochk\\Proxy'),
    TASK('task_ceip_consolidator', 'services', 'Disable CEIP Consolidator', 'Stops Customer Experience Improvement Program uploads.', 'Microsoft\\Windows\\Customer Experience Improvement Program\\Consolidator'),
    TASK('task_ceip_usb', 'services', 'Disable CEIP USB Report', 'Stops USB device telemetry collection.', 'Microsoft\\Windows\\Customer Experience Improvement Program\\UsbCeip'),
    TASK('task_disk_diag', 'services', 'Disable Disk Diagnostic Collector', 'Stops disk diagnostic telemetry.', 'Microsoft\\Windows\\DiskDiagnostic\\Microsoft-Windows-DiskDiagnosticDataCollector'),
    TASK('task_dmclient', 'services', 'Disable Feedback Uploader', 'Stops Feedback Hub report uploads.', 'Microsoft\\Windows\\Feedback\\Siuf\\DmClient'),
    TASK('task_winsat', 'services', 'Disable WinSAT benchmark', 'Stops the automatic system performance benchmark.', 'Microsoft\\Windows\\Maintenance\\WinSAT'),
    TASK('task_analyze_system', 'services', 'Disable Power Efficiency Diagnostics', 'Stops background energy reports.', 'Microsoft\\Windows\\Power Efficiency Diagnostics\\AnalyzeSystem'),
    TASK('task_wer_queue', 'services', 'Disable WER Queue', 'Stops automatic error report queueing.', 'Microsoft\\Windows\\Windows Error Reporting\\QueueReporting'),
    TASK('task_silence_cleanup', 'services', 'Disable Silent Cleanup', 'Stops the silent temp cleanup task that can slow startups.', 'Microsoft\\Windows\\DiskCleanup\\SilentCleanup'),
    A('task_list_enabled', 'services', 'List active custom tasks', 'Prints enabled tasks under Microsoft\\Windows.', 'Get-ScheduledTask | Where-Object { $_.State -eq "Ready" -and $_.TaskPath -like "\\Microsoft\\Windows\\*" } | Select-Object -First 30 TaskName,TaskPath | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),

    /* ===================== GAMING ===================== */
    RT('game_gpu_priority', 'gaming', 'Boost GPU priority for games', 'Raises GPU scheduling priority for game workloads.', String.raw`HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games`, 'GPU Priority', 8, 6),
    RT('game_scheduling_priority', 'gaming', 'Boost CPU priority for games', 'Raises multimedia scheduling priority for games.', String.raw`HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games`, 'Priority', 8, 6),
    RT('game_scheduling_category', 'gaming', 'Games: high scheduling category', 'Sets games to the High scheduling category.', String.raw`HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Multimedia\SystemProfile\Tasks\Games`, 'Scheduling Category', 'High', 'Medium', 'REG_SZ'),
    RT('game_disable_network_throttle', 'gaming', 'Disable game network throttling', 'Raises network throughput priority for games.', REG_PERF, 'NetworkThrottlingIndex', 0xffffffff, 10),
    RT('game_disable_broadcast', 'gaming', 'Disable game DVR broadcast', 'Stops background broadcast capture hooks.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR`, 'BroadcastDVR', 0, 1),
    RT('game_disable_xbox_popup', 'gaming', 'Disable Xbox Game Bar popup', 'Prevents Game Bar from opening on Win+G.', String.raw`HKCU\Software\Microsoft\GameBar`, 'ShowStartupPanel', 0, 1),
    A('game_probe_gpu', 'gaming', 'Read GPU details', 'Prints graphics adapter and driver version.', 'Get-CimInstance Win32_VideoController | ForEach-Object { Write-Output ($_.Name + " | Driver " + $_.DriverVersion + " | VRAM " + [math]::Round($_.AdapterRAM/1GB,1) + " GB") }', 'Query', { impact: 'Low' }),

    /* ===================== NETWORK / FIREWALL ===================== */
    RT('net_disable_ipv6', 'firewall', 'Disable IPv6', 'Turns off the IPv6 network stack.', String.raw`HKLM\SYSTEM\CurrentControlSet\Services\Tcpip6\Parameters`, 'DisabledComponents', 255, 0),
    RT('net_disable_llmnr', 'firewall', 'Disable LLMNR', 'Disables Link-Local Multicast Name Resolution.', String.raw`HKLM\SOFTWARE\Policies\Microsoft\Windows NT\DNSClient`, 'EnableMulticast', 0, 1),
    T('net_disable_netbios', 'firewall', 'Disable NetBIOS over TCP/IP', 'Stops legacy NBT broadcast name resolution on active adapters.', 'Get-CimInstance Win32_NetworkAdapterConfiguration | Where-Object IPEnabled | ForEach-Object { Invoke-CimMethod -InputObject $_ -MethodName SetTcpipNetbios -Arguments @{TcpipNetbiosOptions=2} } | Out-Null; Write-Output "NetBIOS disabled"', 'Get-CimInstance Win32_NetworkAdapterConfiguration | Where-Object IPEnabled | ForEach-Object { Invoke-CimMethod -InputObject $_ -MethodName SetTcpipNetbios -Arguments @{TcpipNetbiosOptions=0} } | Out-Null; Write-Output "NetBIOS default"', { level: 'Advanced', impact: 'Medium' }),
    T('net_enable_ecn', 'network', 'Enable ECN', 'Enables Explicit Congestion Notification.', 'netsh int tcp set global ecncapability=enabled', 'netsh int tcp set global ecncapability=disabled', { level: 'Advanced', impact: 'Low' }),
    T('net_disable_chimney', 'network', 'Disable TCP Chimney offload', 'Disables TCP offload to network hardware.', 'netsh int tcp set global chimney=disabled', 'netsh int tcp set global chimney=enabled', { level: 'Advanced', impact: 'Low' }),
    T('net_enable_rss', 'network', 'Enable Receive Side Scaling', 'Spreads network receive load across CPU cores.', 'netsh int tcp set global rss=enabled', 'netsh int tcp set global rss=disabled', { level: 'Advanced', impact: 'Medium' }),
    T('net_disable_udp_offload', 'network', 'Disable UDP Receive Offload', 'Disables UDP coalescing that can add latency.', 'netsh int udp set global uro=disabled', 'netsh int udp set global uro=enabled', { level: 'Advanced', impact: 'Low' }),
    T('net_mtu_1472', 'network', 'Set MTU 1472', 'Applies a conservative MTU on the active adapter.', '$a=(Get-NetAdapter | Where-Object Status -eq Up | Select-Object -First 1).Name; if($a){ netsh interface ipv4 set subinterface "$a" mtu=1472 store=persistent; Write-Output "MTU 1472 on $a" }', '$a=(Get-NetAdapter | Where-Object Status -eq Up | Select-Object -First 1).Name; if($a){ netsh interface ipv4 set subinterface "$a" mtu=1500 store=persistent; Write-Output "MTU 1500 on $a" }', { level: 'Advanced', impact: 'Medium' }),
    RT('net_disable_auto_proxy', 'network', 'Disable proxy auto-detect', 'Stops WPAD proxy auto-detection.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings`, 'AutoDetect', 0, 1),
    T('net_disable_smb1', 'firewall', 'Disable SMBv1', 'Turns off the insecure legacy SMBv1 server protocol.', 'Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force', 'Set-SmbServerConfiguration -EnableSMB1Protocol $true -Force', { level: 'Advanced', impact: 'Medium' }),
    T('net_enable_smb_compression', 'network', 'Enable SMB compression', 'Improves SMB file transfer throughput where supported.', 'Set-SmbClientConfiguration -EnableCompression $true -Force', 'Set-SmbClientConfiguration -EnableCompression $false -Force', { level: 'Advanced', impact: 'Low' }),
    T('fw_enable_all', 'firewall', 'Enable Windows Firewall', 'Activates firewall on Domain, Public and Private profiles.', 'Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True', 'Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False', { level: 'Basic', impact: 'High' }),
    T('fw_log_all', 'firewall', 'Log allowed and blocked traffic', 'Enables firewall connection logging.', 'Set-NetFirewallProfile -Profile Domain,Public,Private -LogAllowed True -LogBlocked True', 'Set-NetFirewallProfile -Profile Domain,Public,Private -LogAllowed False -LogBlocked False', { level: 'Advanced', impact: 'Low' }),
    T('fw_block_inbound', 'firewall', 'Block all inbound by default', 'Hardens firewall default inbound action.', 'Set-NetFirewallProfile -Profile Domain,Public,Private -DefaultInboundAction Block', 'Set-NetFirewallProfile -Profile Domain,Public,Private -DefaultInboundAction Allow', { level: 'Advanced', impact: 'High' }),
    A('net_flush_arp', 'network', 'Flush ARP cache', 'Clears the Address Resolution Protocol cache.', 'netsh interface ip delete arpcache; Write-Output "ARP cache flushed"', 'Flush', { impact: 'Low' }),
    A('net_flush_netbios', 'network', 'Flush NetBIOS cache', 'Clears the NetBIOS name cache.', 'nbtstat -R', 'Flush', { impact: 'Low' }),
    A('net_renew_ip', 'network', 'Release / renew IP', 'Renews DHCP lease on active adapters.', 'ipconfig /release; ipconfig /renew', 'Run', { level: 'Advanced', impact: 'Medium' }),
    A('net_register_dns', 'network', 'Register DNS', 'Re-registers this PC with DNS servers.', 'ipconfig /registerdns; Write-Output "DNS registration requested"', 'Run', { impact: 'Low' }),
    A('net_reset_proxy', 'network', 'Reset WinHTTP proxy', 'Clears system-level WinHTTP proxy settings.', 'netsh winhttp reset proxy', 'Reset', { impact: 'Low' }),
    A('net_probe', 'network', 'Network adapter report', 'Prints active adapters, link speed and IP addresses.', 'Get-NetAdapter | Where-Object Status -eq Up | ForEach-Object { Write-Output ($_.Name + " | " + $_.LinkSpeed + " | MAC " + $_.MacAddress) }; Get-NetIPAddress -AddressFamily IPv4 | Where-Object IPAddress -notlike "127.*" | ForEach-Object { Write-Output ($_.InterfaceAlias + " | IP " + $_.IPAddress) }', 'Query', { impact: 'Low' }),
    A('net_speed_test_dns', 'network', 'Test DNS resolution', 'Resolves a known host to verify DNS.', 'Resolve-DnsName ascendproject.pages.dev -ErrorAction SilentlyContinue | Select-Object -First 3 Name,Type,IPAddress | Format-Table -AutoSize | Out-String', 'Test', { impact: 'Low' }),

    /* ===================== PRIVACY / TRACKING ===================== */
    RT('priv_allow_telemetry', 'tracking', 'Full telemetry off (policy)', 'Sets diagnostic data to the minimum level.', String.raw`HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection`, 'AllowTelemetry', 0, 3),
    RT('priv_disable_cloud_clipboard', 'tracking', 'Disable cloud clipboard', 'Stops syncing clipboard content to the cloud.', String.raw`HKCU\Software\Microsoft\Clipboard`, 'EnableCloudClipboard', 0, 1),
    RT('priv_disable_cortana', 'tracking', 'Disable Cortana', 'Turns off Cortana consent and integration.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Search`, 'CortanaConsent', 0, 1),
    RT('priv_disable_online_speech', 'tracking', 'Disable online speech recognition', 'Stops sending voice data for online recognition.', String.raw`HKCU\Software\Microsoft\Speech_OneCore\Settings\OnlineSpeechPrivacy`, 'HasAccepted', 0, 1),
    RT('priv_deny_microphone', 'tracking', 'Block microphone access', 'Denies app access to the system microphone.', REG_CONSENT + String.raw`\microphone`, 'Value', 'Deny', 'Allow', 'REG_SZ', { level: 'Basic', impact: 'Medium' }),
    RT('priv_deny_camera', 'tracking', 'Block camera access', 'Denies app access to the system webcam.', REG_CONSENT + String.raw`\webcam`, 'Value', 'Deny', 'Allow', 'REG_SZ', { level: 'Basic', impact: 'Medium' }),
    RT('priv_deny_contacts', 'tracking', 'Block contacts access', 'Denies app access to your contacts.', REG_CONSENT + String.raw`\contacts`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_calendar', 'tracking', 'Block calendar access', 'Denies app access to calendar data.', REG_CONSENT + String.raw`\appointments`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_location', 'tracking', 'Block location access', 'Denies app access to geolocation.', REG_CONSENT + String.raw`\location`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_account_info', 'tracking', 'Block account info access', 'Denies app access to account details.', REG_CONSENT + String.raw`\userAccountInformation`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_phone', 'tracking', 'Block phone access', 'Denies app access to phone calls.', REG_CONSENT + String.raw`\phoneCall`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_messages', 'tracking', 'Block messages access', 'Denies app access to SMS/MMS.', REG_CONSENT + String.raw`\chat`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_deny_radios', 'tracking', 'Block radio access', 'Denies app access to Bluetooth radios.', REG_CONSENT + String.raw`\radios`, 'Value', 'Deny', 'Allow', 'REG_SZ'),
    RT('priv_disable_lockspotlight', 'tracking', 'Disable Windows Spotlight', 'Stops rotating lock screen photos and ads.', REG_CDM, 'RotatingLockScreenOverlayEnabled', 0, 1),
    RT('priv_disable_spotlight_ads', 'tracking', 'Disable lock screen ads', 'Stops suggested content on the lock screen.', REG_CDM, 'SubscribedContent-338387Enabled', 0, 1),
    RT('priv_disable_start_suggestions', 'tracking', 'Disable Start suggestions', 'Stops suggested apps in the Start menu.', REG_CDM, 'SubscribedContent-338388Enabled', 0, 1),
    RT('priv_disable_welcome', 'tracking', 'Disable welcome experience', 'Stops post-update welcome popups.', REG_CDM, 'SubscribedContent-310093Enabled', 0, 1),
    RT('priv_disable_app_suggestions', 'tracking', 'Disable app suggestions', 'Stops Microsoft Store app recommendations.', REG_CDM, 'SubscribedContent-353694Enabled', 0, 1),
    RT('priv_disable_track_progs', 'tracking', 'Disable app launch tracking', 'Stops recording most-used applications.', REG_ADV, 'Start_TrackProgs', 0, 1),
    RT('priv_disable_track_docs', 'tracking', 'Disable recent document tracking', 'Stops recording recently opened files.', REG_ADV, 'Start_TrackDocs', 0, 1),
    RT('priv_disable_search_history', 'tracking', 'Disable device search history', 'Stops saving local search history.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\SearchSettings`, 'IsDeviceSearchHistoryEnabled', 0, 1),
    RT('priv_disable_wer_archive', 'privacy', 'Disable error report archive', 'Stops Windows from archiving problem reports.', String.raw`HKLM\SOFTWARE\Microsoft\Windows\Windows Error Reporting`, 'Archive', 0, 1),
    A('priv_clear_clipboard', 'privacy', 'Clear clipboard', 'Empties the system clipboard immediately.', 'Set-Clipboard -Value ""; Write-Output "Clipboard cleared"', 'Clear', { impact: 'Low' }),
    A('priv_clear_recent', 'privacy', 'Clear Recent files list', 'Deletes Explorer quick-access jump list history.', 'Remove-Item "$env:APPDATA\\Microsoft\\Windows\\Recent\\*" -Force -ErrorAction SilentlyContinue; Write-Output "Recent list cleared"', 'Clear', { level: 'Basic', impact: 'Low' }),

    /* ===================== EXPLORER / SHELL ===================== */
    RT('exp_show_super_hidden', 'explorer', 'Show protected OS files', 'Reveals hidden system files in Explorer.', REG_ADV, 'ShowSuperHidden', 1, 0, 'REG_DWORD', { level: 'Advanced' }),
    RT('exp_separate_process', 'explorer', 'Launch folders in separate process', 'Isolates Explorer windows for stability.', REG_ADV, 'SeparateProcess', 1, 0),
    RT('exp_disable_autorun', 'explorer', 'Disable AutoRun / AutoPlay', 'Stops automatic execution on removable drives.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Policies\Explorer`, 'NoDriveTypeAutoRun', 255, 145),
    RT('exp_no_delete_confirm', 'explorer', 'Disable recycle confirmation', 'Deletes to Recycle Bin without a confirmation dialog.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Policies\Explorer`, 'ConfirmFileDelete', 0, 1),
    RT('exp_disable_zone_id', 'explorer', 'Disable "Downloaded from Internet" tag', 'Stops adding Zone.Identifier to downloaded files.', String.raw`HKCU\Software\Microsoft\Windows\CurrentVersion\Policies\Explorer`, 'SaveZoneInformation', 1, 2, 'REG_DWORD', { level: 'Advanced' }),
    RT('exp_disable_shortcut_text', 'explorer', 'Remove "Shortcut" suffix', 'Removes the "Shortcut" label on new .lnk files.', String.raw`HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer`, 'link', '', 'Shortcut', 'REG_SZ', { level: 'Advanced', impact: 'Low' }),
    T('exp_hide_shortcut_arrow', 'explorer', 'Hide shortcut arrow overlay', 'Blanks the shortcut arrow icon overlay.', 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Shell Icons" /v 29 /t REG_SZ /d "%windir%\\System32\\shell32.dll,-50" /f', 'reg delete "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Shell Icons" /v 29 /f', { level: 'Advanced', impact: 'Low' }),
    A('exp_restart', 'explorer', 'Restart Explorer', 'Restarts the Windows shell cleanly.', 'Stop-Process -Name explorer -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 600; Start-Process explorer.exe; Write-Output "Explorer restarted"', 'Restart', { level: 'Basic', impact: 'Medium' }),
    A('exp_icon_cache', 'explorer', 'Rebuild icon cache', 'Clears icon cache database entries.', 'ie4uinit.exe -show; Remove-Item "$env:LOCALAPPDATA\\IconCache.db" -Force -ErrorAction SilentlyContinue; Write-Output "Icon cache refreshed"', 'Rebuild', { level: 'Basic', impact: 'Low' }),

    /* ===================== SHORTCUTS / TOOLS ===================== */
    A('tool_taskmgr', 'shortcuts', 'Open Task Manager', 'Launches Windows Task Manager.', 'Start-Process taskmgr.exe', 'Open', { impact: 'Low' }),
    A('tool_resmon', 'shortcuts', 'Open Resource Monitor', 'Launches the detailed resource monitor.', 'Start-Process resmon.exe', 'Open', { impact: 'Low' }),
    A('tool_eventviewer', 'shortcuts', 'Open Event Viewer', 'Launches Windows Event Viewer.', 'Start-Process eventvwr.msc', 'Open', { impact: 'Low' }),
    A('tool_services', 'shortcuts', 'Open Services', 'Launches the Services management console.', 'Start-Process services.msc', 'Open', { impact: 'Low' }),
    A('tool_diskmgmt', 'shortcuts', 'Open Disk Management', 'Launches Disk Management.', 'Start-Process diskmgmt.msc', 'Open', { impact: 'Low' }),
    A('tool_devmgmt', 'shortcuts', 'Open Device Manager', 'Launches Device Manager.', 'Start-Process devmgmt.msc', 'Open', { impact: 'Low' }),
    A('tool_regedit', 'shortcuts', 'Open Registry Editor', 'Launches regedit.', 'Start-Process regedit.exe', 'Open', { level: 'Advanced', impact: 'Low' }),
    A('tool_msinfo', 'shortcuts', 'Open System Information', 'Launches msinfo32.', 'Start-Process msinfo32.exe', 'Open', { impact: 'Low' }),
    A('tool_perfopts', 'shortcuts', 'Open Performance Options', 'Opens visual effects settings.', 'Start-Process SystemPropertiesPerformance.exe', 'Open', { impact: 'Low' }),
    A('tool_control', 'shortcuts', 'Open Control Panel', 'Launches Control Panel.', 'Start-Process control.exe', 'Open', { impact: 'Low' }),
    A('tool_defender', 'shortcuts', 'Open Windows Security', 'Opens the Windows Security settings page.', 'Start-Process "ms-settings:windowsdefender"', 'Open', { impact: 'Low' }),
    A('tool_startup', 'shortcuts', 'Open Startup Apps', 'Opens the Startup Apps settings page.', 'Start-Process "ms-settings:startupapps"', 'Open', { impact: 'Low' }),
    A('tool_display', 'shortcuts', 'Open Display Settings', 'Opens display configuration.', 'Start-Process "ms-settings:display"', 'Open', { impact: 'Low' }),
    A('tool_network', 'shortcuts', 'Open Network Settings', 'Opens network configuration.', 'Start-Process "ms-settings:network"', 'Open', { impact: 'Low' }),
    A('tool_restore', 'shortcuts', 'Open System Restore', 'Launches the System Restore wizard.', 'Start-Process rstrui.exe', 'Open', { level: 'Advanced', impact: 'Low' }),

    /* ===================== CLEANUP EXTRA ===================== */
    A('clean_event_logs', 'cleanup', 'Clear Windows event logs', 'Clears Application, System, Setup and Security logs.', 'wevtutil cl Application; wevtutil cl System; wevtutil cl Setup; wevtutil cl Security; Write-Output "Event logs cleared"', 'Clear', { level: 'Advanced', impact: 'Medium', locked: true }),
    A('clean_wer_reports', 'cleanup', 'Clear error reports', 'Deletes queued and archived Windows Error Reports.', 'Remove-Item "$env:LOCALAPPDATA\\Microsoft\\Windows\\WER\\ReportQueue\\*" -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item "$env:LOCALAPPDATA\\Microsoft\\Windows\\WER\\ReportArchive\\*" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output "WER reports cleared"', 'Clear', { impact: 'Low' }),
    A('clean_directx_shader', 'cleanup', 'Clear DirectX shader cache', 'Deletes cached D3D shaders.', 'Remove-Item "$env:LOCALAPPDATA\\Microsoft\\DirectX\\ShaderCache\\*" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output "Shader cache cleared"', 'Clear', { impact: 'Low' }),
    A('clean_nvidia_shader', 'cleanup', 'Clear NVIDIA shader cache', 'Deletes NVIDIA DXCache and GLCache folders.', 'Remove-Item "$env:LOCALAPPDATA\\NVIDIA\\DXCache\\*" -Recurse -Force -ErrorAction SilentlyContinue; Remove-Item "$env:LOCALAPPDATA\\NVIDIA\\GLCache\\*" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output "NVIDIA cache cleared"', 'Clear', { impact: 'Low' }),
    A('clean_font_cache', 'cleanup', 'Clear font cache', 'Stops FontCache and removes cached font data.', 'Stop-Service FontCache -Force -ErrorAction SilentlyContinue; Remove-Item "C:\\Windows\\ServiceProfiles\\LocalService\\AppData\\Local\\FontCache\\*" -Recurse -Force -ErrorAction SilentlyContinue; Start-Service FontCache -ErrorAction SilentlyContinue; Write-Output "Font cache rebuilt"', 'Clear', { level: 'Advanced', impact: 'Medium' }),
    A('clean_win_logs', 'cleanup', 'Clear Windows log files', 'Deletes logs under C:\\Windows\\Logs.', 'Remove-Item "C:\\Windows\\Logs\\*" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output "Windows logs cleared"', 'Clear', { level: 'Advanced', impact: 'Medium' }),
    A('clean_inet_temp', 'cleanup', 'Clear Internet temporary files', 'Clears cached web content via control panel API.', 'RunDll32.exe InetCpl.cpl,ClearMyTracksByProcess 8; Write-Output "Internet cache cleared"', 'Clear', { impact: 'Low' }),

    /* ===================== DIAGNOSTICS / SYSTEM INFO ===================== */
    A('diag_sfc', 'diagnostics', 'Run SFC /scannow', 'Scans and repairs protected Windows system files.', 'sfc /scannow', 'Scan', { level: 'Advanced', impact: 'High' }),
    A('diag_dism', 'diagnostics', 'Run DISM RestoreHealth', 'Repairs the Windows component store.', 'DISM /Online /Cleanup-Image /RestoreHealth', 'Repair', { level: 'Advanced', impact: 'High' }),
    A('diag_memtest', 'diagnostics', 'Windows Memory Diagnostic', 'Schedules a RAM test on next reboot.', 'mdsched.exe', 'Launch', { level: 'Advanced', impact: 'Medium' }),
    A('diag_uptime', 'diagnostics', 'System uptime', 'Prints current uptime and last boot time.', 'Get-Uptime | Format-List | Out-String; (Get-CimInstance Win32_OperatingSystem).LastBootUpTime', 'Query', { impact: 'Low' }),
    A('diag_os', 'diagnostics', 'Windows build info', 'Prints OS edition, version and build number.', '$o=Get-CimInstance Win32_OperatingSystem; Write-Output ($o.Caption + " | Version " + $o.Version + " | Build " + $o.BuildNumber)', 'Query', { impact: 'Low' }),
    A('diag_startup_programs', 'diagnostics', 'List startup programs', 'Prints configured startup entries.', 'Get-CimInstance Win32_StartupCommand | Select-Object Name,Command,Location | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    A('diag_services_count', 'diagnostics', 'Service status summary', 'Counts running and stopped services.', '$s=Get-Service; Write-Output ("Running: " + ($s | Where-Object Status -eq Running).Count + " | Stopped: " + ($s | Where-Object Status -eq Stopped).Count)', 'Query', { impact: 'Low' }),
    A('diag_hotfixes', 'diagnostics', 'Recent Windows updates', 'Lists the 10 most recent installed hotfixes.', 'Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 HotFixID,InstalledOn | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    A('diag_battery', 'diagnostics', 'Battery health', 'Prints battery design vs full charge capacity.', 'Get-CimInstance Win32_Battery | Select-Object Name,EstimatedChargeRemaining,@{n="Health%";e={if($_.DesignCapacity -gt 0){[math]::Round(100*$_.FullChargeCapacity/$_.DesignCapacity,1)}else{"N/A"}}} | Format-Table -AutoSize | Out-String', 'Query', { impact: 'Low' }),
    A('diag_motherboard', 'diagnostics', 'Motherboard / BIOS', 'Prints manufacturer, model and BIOS version.', '$b=Get-CimInstance Win32_BaseBoard; $s=Get-CimInstance Win32_BIOS; Write-Output ("Board: " + $b.Manufacturer + " " + $b.Product + " | BIOS: " + $s.SMBIOSBIOSVersion)', 'Query', { impact: 'Low' }),
    A('diag_admin', 'diagnostics', 'Administrator check', 'Confirms elevation status.', 'if(([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)){ Write-Output "ADMIN: YES" } else { Write-Output "ADMIN: NO" }', 'Query', { impact: 'Low' }),

    /* ===================== ADDITIONAL SYSTEM ===================== */
    RT('sys_enable_long_paths', 'system', 'Enable long file paths', 'Removes the 260-character Win32 path limit.', String.raw`HKLM\SYSTEM\CurrentControlSet\Control\FileSystem`, 'LongPathsEnabled', 1, 0, 'REG_DWORD', { level: 'Advanced', impact: 'Low' }),
    RT('sys_disable_auto_restart', 'system', 'Disable auto-restart after updates', 'Stops Windows from automatically rebooting after updates.', String.raw`HKLM\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate\AU`, 'NoAutoRebootWithLoggedOnUsers', 1, 0),
    RT('sys_disable_uac', 'system', 'Disable UAC prompts', 'Turns off User Account Control elevation prompts.', String.raw`HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System`, 'EnableLUA', 0, 1, 'REG_DWORD', { level: 'Advanced', impact: 'High', locked: true }),
    RT('sys_disable_defender_realtime', 'system', 'Disable Defender real-time', 'Turns off Microsoft Defender real-time protection.', String.raw`HKLM\SOFTWARE\Policies\Microsoft\Windows Defender`, 'DisableRealtimeMonitoring', 1, 0, 'REG_DWORD', { level: 'Advanced', impact: 'High', locked: true }),
    A('sys_reset_hosts', 'system', 'Reset hosts file', 'Restores the default Windows hosts file (not reversible).', 'Set-Content -Path "C:\\Windows\\System32\\drivers\\etc\\hosts" -Value "# Copyright (c) Microsoft Corp.","127.0.0.1 localhost","::1 localhost" -Encoding ASCII; ipconfig /flushdns; Write-Output "Hosts file reset"', 'Reset', { level: 'Advanced', impact: 'Medium', locked: true }),
    T('sys_enable_f8_boot', 'system', 'Enable advanced boot menu', 'Enables the F8 advanced startup options key.', 'bcdedit /set {default} bootmenupolicy legacy', 'bcdedit /deletevalue {default} bootmenupolicy', { level: 'Advanced', impact: 'Low' }),
    RT('sys_show_battery_percent', 'system', 'Show battery percentage', 'Displays battery percentage in the taskbar tray.', REG_ADV, 'ShowBatteryPercentage', 1, 0),
  ]

  window.ASCEND_EXTRA_TWEAKS = EXTRA
})()
