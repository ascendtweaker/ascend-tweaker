const PAGES = {
  dashboard: { title: 'Dashboard', subtitle: 'A clean workspace for performance, privacy, and control.', eyebrow: 'OVERVIEW' },
  optimize: { title: 'Optimize', subtitle: 'Performance and gaming tweaks in one place.', eyebrow: 'OPTIMIZE' },
  privacy: { title: 'Privacy', subtitle: 'Privacy and network controls, neatly grouped.', eyebrow: 'PRIVACY' },
  maintenance: { title: 'Maintenance', subtitle: 'Cleanup and system tools when you need them.', eyebrow: 'MAINTENANCE' }
}

const TWEAKS = [
  {
    id: 'perf_visual_effects',
    category: 'performance',
    name: 'Best performance visual effects',
    description: 'Adjusts Windows visual effects for responsiveness instead of appearance.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" /v VisualFXSetting /t REG_DWORD /d 2 /f; reg add "HKCU\\Control Panel\\Desktop" /v UserPreferencesMask /t REG_BINARY /d 9012038010000000 /f; reg add "HKCU\\Control Panel\\Desktop\\WindowMetrics" /v MinAnimate /t REG_SZ /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\VisualEffects" /v VisualFXSetting /t REG_DWORD /d 1 /f; reg add "HKCU\\Control Panel\\Desktop" /v UserPreferencesMask /t REG_BINARY /d 9E3E078012000000 /f; reg add "HKCU\\Control Panel\\Desktop\\WindowMetrics" /v MinAnimate /t REG_SZ /d 1 /f'
  },
  {
    id: 'perf_transparency',
    category: 'performance',
    name: 'Disable transparency effects',
    description: 'Turns off transparency to reduce UI overhead and improve snappiness.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v EnableTransparency /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v EnableTransparency /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_animations',
    category: 'performance',
    name: 'Disable window animations',
    description: 'Reduces animation delays when minimizing and opening windows.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Control Panel\\Desktop\\WindowMetrics" /v MinAnimate /t REG_SZ /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v TaskbarAnimations /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Control Panel\\Desktop\\WindowMetrics" /v MinAnimate /t REG_SZ /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v TaskbarAnimations /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_startup_delay',
    category: 'performance',
    name: 'Disable startup delay',
    description: 'Removes the startup app delay for faster boot-to-desktop app loading.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Serialize" /v StartupDelayInMSec /t REG_DWORD /d 0 /f',
    revert: 'reg delete "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Serialize" /v StartupDelayInMSec /f'
  },
  {
    id: 'perf_background_apps',
    category: 'performance',
    name: 'Disable background apps',
    description: 'Prevents apps from running in the background when not in use.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications" /v GlobalUserDisabled /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\BackgroundAccessApplications" /v GlobalUserDisabled /t REG_DWORD /d 0 /f'
  },
  {
    id: 'perf_power_throttling',
    category: 'performance',
    name: 'Disable power throttling',
    description: 'Stops Windows from throttling background processes on capable systems.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Power\\PowerThrottling" /v PowerThrottlingOff /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Power\\PowerThrottling" /v PowerThrottlingOff /t REG_DWORD /d 0 /f'
  },
  {
    id: 'perf_hibernation',
    category: 'performance',
    name: 'Disable hibernation',
    description: 'Disables hibernation and frees disk space used by hiberfil.sys.',
    type: 'toggle',
    apply: 'powercfg /h off',
    revert: 'powercfg /h on'
  },
  {
    id: 'perf_ultimate_plan',
    category: 'performance',
    name: 'Ultimate Performance plan',
    description: 'Adds and activates the Ultimate Performance power plan.',
    type: 'action',
    actionLabel: 'Apply',
    apply: 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61; powercfg -setactive e9a42b02-d5df-448d-aa00-03f14749eb61'
  },
  {
    id: 'perf_fast_startup',
    category: 'performance',
    name: 'Disable Fast Startup',
    description: 'Turns off Fast Startup for cleaner boots and fewer update issues.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power" /v HiberbootEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Power" /v HiberbootEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_aero_shake',
    category: 'performance',
    name: 'Disable Aero Shake',
    description: 'Prevents shaking a window from minimizing other windows.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v DisallowShaking /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v DisallowShaking /t REG_DWORD /d 0 /f'
  },
  {
    id: 'gaming_game_mode',
    category: 'gaming',
    name: 'Enable Game Mode',
    description: 'Turns on Windows Game Mode for gaming sessions.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\GameBar" /v AutoGameModeEnabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\GameBar" /v AllowAutoGameMode /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\GameBar" /v AutoGameModeEnabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\GameBar" /v AllowAutoGameMode /t REG_DWORD /d 0 /f'
  },
  {
    id: 'gaming_game_dvr',
    category: 'gaming',
    name: 'Disable Game DVR / Captures',
    description: 'Disables background capture features that can affect performance.',
    type: 'toggle',
    apply: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR" /v AllowGameDVR /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\GameDVR" /v AllowGameDVR /t REG_DWORD /d 1 /f'
  },
  {
    id: 'gaming_hags',
    category: 'gaming',
    name: 'Enable hardware accelerated GPU scheduling',
    description: 'Enables HAGS where supported (restart may be required).',
    type: 'toggle',
    apply: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v HwSchMode /t REG_DWORD /d 2 /f',
    revert: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers" /v HwSchMode /t REG_DWORD /d 1 /f'
  },
  {
    id: 'gaming_mouse_accel',
    category: 'gaming',
    name: 'Disable mouse acceleration',
    description: 'Sets raw-feeling mouse input by disabling Enhance Pointer Precision.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d 0 /f; reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold1 /t REG_SZ /d 0 /f; reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold2 /t REG_SZ /d 0 /f',
    revert: 'reg add "HKCU\\Control Panel\\Mouse" /v MouseSpeed /t REG_SZ /d 1 /f; reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold1 /t REG_SZ /d 6 /f; reg add "HKCU\\Control Panel\\Mouse" /v MouseThreshold2 /t REG_SZ /d 10 /f'
  },
  {
    id: 'gaming_fullscreen_opt',
    category: 'gaming',
    name: 'Disable fullscreen optimizations (global)',
    description: 'Disables fullscreen optimizations globally for better compatibility in some games.',
    type: 'toggle',
    apply: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_FSEBehaviorMode /t REG_DWORD /d 2 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_HonorUserFSEBehaviorMode /t REG_DWORD /d 1 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_DXGIHonorFSEWindowsCompatible /t REG_DWORD /d 1 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_EFSEFeatureFlags /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\System\\GameConfigStore" /v GameDVR_FSEBehaviorMode /t REG_DWORD /d 0 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_HonorUserFSEBehaviorMode /t REG_DWORD /d 0 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_DXGIHonorFSEWindowsCompatible /t REG_DWORD /d 0 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_EFSEFeatureFlags /t REG_DWORD /d 1 /f'
  },
  {
    id: 'gaming_priority',
    category: 'gaming',
    name: 'Optimize system responsiveness for games',
    description: 'Adjusts priority separation to favor foreground apps and games.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 38 /f',
    revert: 'reg add "HKLM\\SYSTEM\\CurrentControlSet\\Control\\PriorityControl" /v Win32PrioritySeparation /t REG_DWORD /d 2 /f'
  },
  {
    id: 'perf_widgets',
    category: 'performance',
    name: 'Disable widgets',
    description: 'Turns off widgets to reduce background activity.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v TaskbarDa /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Dsh" /v AllowNewsAndInterests /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v TaskbarDa /t REG_DWORD /d 1 /f; reg delete "HKLM\\SOFTWARE\\Policies\\Microsoft\\Dsh" /v AllowNewsAndInterests /f'
  },
  {
    id: 'perf_tips',
    category: 'performance',
    name: 'Disable tips and suggestions',
    description: 'Stops Windows tips, suggestions, and welcome experiences.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338389Enabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-310093Enabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SoftLandingEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338389Enabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-310093Enabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SoftLandingEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_search_web',
    category: 'performance',
    name: 'Disable web results in Search',
    description: 'Keeps Windows Search focused on local results.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer" /v DisableSearchBoxSuggestions /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Windows Search" /v ConnectedSearchUseWeb /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer" /v DisableSearchBoxSuggestions /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Windows Search" /v ConnectedSearchUseWeb /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_sysmain',
    category: 'performance',
    name: 'Disable SysMain service',
    description: 'Disables SysMain (Superfetch) which can cause disk usage on some PCs.',
    type: 'toggle',
    apply: 'sc stop SysMain; sc config SysMain start= disabled',
    revert: 'sc config SysMain start= auto; sc start SysMain'
  },
  {
    id: 'perf_wer',
    category: 'performance',
    name: 'Disable Windows Error Reporting',
    description: 'Disables error reporting service to reduce background noise.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting" /v Disabled /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting" /v Disabled /t REG_DWORD /d 0 /f'
  },
  {
    id: 'perf_sticky_keys',
    category: 'performance',
    name: 'Disable Sticky Keys prompt',
    description: 'Prevents the Sticky Keys popup when pressing Shift repeatedly.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Control Panel\\Accessibility\\StickyKeys" /v Flags /t REG_SZ /d 506 /f',
    revert: 'reg add "HKCU\\Control Panel\\Accessibility\\StickyKeys" /v Flags /t REG_SZ /d 510 /f'
  },
  {
    id: 'perf_game_bar',
    category: 'gaming',
    name: 'Disable Xbox Game Bar',
    description: 'Turns off Game Bar overlays and background hooks.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 0 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\GameBar" /v UseNexusForGameBarEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR" /v AppCaptureEnabled /t REG_DWORD /d 1 /f; reg add "HKCU\\System\\GameConfigStore" /v GameDVR_Enabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\GameBar" /v UseNexusForGameBarEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_diagtrack',
    category: 'performance',
    name: 'Disable telemetry services',
    description: 'Disables Connected User Experiences and Telemetry service.',
    type: 'toggle',
    apply: 'sc stop DiagTrack; sc config DiagTrack start= disabled; sc stop dmwappushservice; sc config dmwappushservice start= disabled',
    revert: 'sc config DiagTrack start= auto; sc start DiagTrack; sc config dmwappushservice start= auto; sc start dmwappushservice'
  },
  {
    id: 'perf_wsearch',
    category: 'performance',
    name: 'Disable Windows Search indexing',
    description: 'Stops the indexing service to reduce background disk usage.',
    type: 'toggle',
    apply: 'sc stop WSearch; sc config WSearch start= disabled',
    revert: 'sc config WSearch start= delayed-auto; sc start WSearch'
  },
  {
    id: 'perf_delivery_opt',
    category: 'performance',
    name: 'Disable Delivery Optimization',
    description: 'Turns off peer-to-peer update delivery to reduce background network use.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DeliveryOptimization" /v DODownloadMode /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DeliveryOptimization" /v DODownloadMode /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_app_tracking',
    category: 'performance',
    name: 'Disable app launch tracking',
    description: 'Stops Windows from tracking app launches for suggestions and search.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Start_TrackProgs /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Start_TrackProgs /t REG_DWORD /d 1 /f'
  },
  {
    id: 'perf_game_priority',
    category: 'performance',
    name: 'Prioritize games and foreground apps',
    description: 'Sets multimedia system profile values for better game responsiveness.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "GPU Priority" /t REG_DWORD /d 8 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v Priority /t REG_DWORD /d 6 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Scheduling Category" /t REG_SZ /d High /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "SFIO Priority" /t REG_SZ /d High /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "GPU Priority" /t REG_DWORD /d 8 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v Priority /t REG_DWORD /d 2 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "Scheduling Category" /t REG_SZ /d Medium /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile\\Tasks\\Games" /v "SFIO Priority" /t REG_SZ /d Normal /f'
  },
  {
    id: 'perf_network_throttling',
    category: 'performance',
    name: 'Disable network throttling',
    description: 'Removes the default network throttling limit for multimedia/games.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 4294967295 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v NetworkThrottlingIndex /t REG_DWORD /d 10 /f'
  },
  {
    id: 'perf_system_responsiveness',
    category: 'performance',
    name: 'Optimize system responsiveness',
    description: 'Sets system profile responsiveness for better foreground performance.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Multimedia\\SystemProfile" /v SystemResponsiveness /t REG_DWORD /d 20 /f'
  },
  {
    id: "perf_prefetch",
    risk: "Advanced",
    category: "performance",
    name: "Disable Prefetch",
    description: "Turns off Windows prefetching to reduce background disk activity.",
    type: "toggle",
    apply: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\\PrefetchParameters\" /v EnablePrefetcher /t REG_DWORD /d 0 /f; reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\\PrefetchParameters\" /v EnableSuperfetch /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\\PrefetchParameters\" /v EnablePrefetcher /t REG_DWORD /d 3 /f; reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\\PrefetchParameters\" /v EnableSuperfetch /t REG_DWORD /d 3 /f"
  },
  {
    id: "perf_maintenance",
    category: "performance",
    name: "Disable automatic maintenance",
    description: "Stops Windows from running scheduled maintenance tasks in the background.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Schedule\\Maintenance\" /v MaintenanceDisabled /t REG_DWORD /d 1 /f",
    revert: "reg add \"HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Schedule\\Maintenance\" /v MaintenanceDisabled /t REG_DWORD /d 0 /f"
  },
  {
    id: "perf_mpo",
    restart: true,
    category: "performance",
    name: "Disable Multiplane Overlay (MPO)",
    description: "Can reduce flicker and stutter on some GPUs and monitors.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Microsoft\\Windows\\Dwm\" /v OverlayTestMode /t REG_DWORD /d 5 /f",
    revert: "reg delete \"HKLM\\SOFTWARE\\Microsoft\\Windows\\Dwm\" /v OverlayTestMode /f"
  },
  {
    id: "perf_edge_preload",
    recommended: true,
    category: "performance",
    name: "Disable Edge background preload",
    description: "Stops Edge from running and preloading in the background.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge\" /v StartupBoostEnabled /t REG_DWORD /d 0 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge\" /v BackgroundModeEnabled /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge\" /v StartupBoostEnabled /t REG_DWORD /d 1 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge\" /v BackgroundModeEnabled /t REG_DWORD /d 1 /f"
  },
  {
    id: "perf_start_ads",
    category: "performance",
    name: "Disable Start menu ads",
    description: "Removes suggestions and promoted apps from the Start menu.",
    type: "toggle",
    apply: "reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SystemPaneSuggestionsEnabled /t REG_DWORD /d 0 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SubscribedContent-338388Enabled /t REG_DWORD /d 0 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SubscribedContent-338393Enabled /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SystemPaneSuggestionsEnabled /t REG_DWORD /d 1 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SubscribedContent-338388Enabled /t REG_DWORD /d 1 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager\" /v SubscribedContent-338393Enabled /t REG_DWORD /d 1 /f"
  },
  {
    id: "perf_classic_menu",
    restart: true,
    category: "performance",
    name: "Restore classic context menu",
    description: "Brings back the full right-click menu without the Show more options step.",
    type: "toggle",
    apply: "reg add \"HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32\" /ve /t REG_SZ /d \"\" /f",
    revert: "reg delete \"HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\" /f"
  },
  {
    id: "perf_large_cache",
    risk: "Advanced",
    category: "performance",
    name: "Enable large system cache",
    description: "Allocates more memory for file caching to speed up disk reads.",
    type: "toggle",
    apply: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\" /v LargeSystemCache /t REG_DWORD /d 1 /f",
    revert: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\" /v LargeSystemCache /t REG_DWORD /d 0 /f"
  },
  {
    id: "perf_paging_executive",
    risk: "Advanced",
    category: "performance",
    name: "Keep kernel in RAM (disable paging executive)",
    description: "Prevents Windows from paging kernel code to disk.",
    type: "toggle",
    apply: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\" /v DisablePagingExecutive /t REG_DWORD /d 1 /f",
    revert: "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Memory Management\" /v DisablePagingExecutive /t REG_DWORD /d 0 /f"
  },
  {
    id: "gaming_xbox_services",
    category: "gaming",
    name: "Disable Xbox background services",
    description: "Stops Xbox services that run in the background when not needed.",
    type: "toggle",
    apply: "sc stop XblAuthManager; sc config XblAuthManager start= disabled; sc stop XblGameSave; sc config XblGameSave start= disabled; sc stop XboxNetApiSvc; sc config XboxNetApiSvc start= disabled",
    revert: "sc config XblAuthManager start= demand; sc start XblAuthManager; sc config XblGameSave start= demand; sc start XblGameSave; sc config XboxNetApiSvc start= demand; sc start XboxNetApiSvc"
  },
  {
    id: "gaming_nagle",
    category: "gaming",
    name: "Disable Nagle algorithm",
    description: "Lowers network latency by disabling packet buffering (TCPNoDelay).",
    type: "toggle",
    apply: "$if = Get-ChildItem 'HKLM:\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces'; foreach($i in $if){ Set-ItemProperty -Path $i.PSPath -Name TcpAckFrequency -Value 1 -Type DWord -ErrorAction SilentlyContinue; Set-ItemProperty -Path $i.PSPath -Name TCPNoDelay -Value 1 -Type DWord -ErrorAction SilentlyContinue; Set-ItemProperty -Path $i.PSPath -Name TcpDelAckTicks -Value 0 -Type DWord -ErrorAction SilentlyContinue }",
    revert: "$if = Get-ChildItem 'HKLM:\\SYSTEM\\CurrentControlSet\\Services\\Tcpip\\Parameters\\Interfaces'; foreach($i in $if){ Set-ItemProperty -Path $i.PSPath -Name TcpAckFrequency -Value 2 -Type DWord -ErrorAction SilentlyContinue; Set-ItemProperty -Path $i.PSPath -Name TCPNoDelay -Value 0 -Type DWord -ErrorAction SilentlyContinue; Set-ItemProperty -Path $i.PSPath -Name TcpDelAckTicks -Value 2 -Type DWord -ErrorAction SilentlyContinue }"
  },
  {
    id: "privacy_cortana",
    category: "privacy",
    name: "Disable Cortana",
    description: "Turns off Cortana and its background presence.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Windows Search\" /v AllowCortana /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Windows Search\" /v AllowCortana /t REG_DWORD /d 1 /f"
  },
  {
    id: "privacy_copilot",
    recommended: true,
    category: "privacy",
    name: "Disable Copilot",
    description: "Removes Copilot from Windows and its taskbar button.",
    type: "toggle",
    apply: "reg add \"HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot\" /v TurnOffWindowsCopilot /t REG_DWORD /d 1 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced\" /v ShowCopilotButton /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot\" /v TurnOffWindowsCopilot /t REG_DWORD /d 0 /f; reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced\" /v ShowCopilotButton /t REG_DWORD /d 1 /f"
  },
  {
    id: "privacy_recall",
    category: "privacy",
    name: "Disable Recall snapshots",
    description: "Disables Windows Recall AI snapshots.",
    type: "toggle",
    apply: "reg add \"HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsAI\" /v DisableAIDataAnalysis /t REG_DWORD /d 1 /f",
    revert: "reg add \"HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsAI\" /v DisableAIDataAnalysis /t REG_DWORD /d 0 /f"
  },
  {
    id: "privacy_location",
    category: "privacy",
    name: "Disable location services",
    description: "Turns off Windows location tracking.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\LocationAndSensors\" /v DisableLocation /t REG_DWORD /d 1 /f",
    revert: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\LocationAndSensors\" /v DisableLocation /t REG_DWORD /d 0 /f"
  },
  {
    id: "privacy_activity",
    category: "privacy",
    name: "Disable activity history",
    description: "Stops Windows from collecting and uploading your activity.",
    type: "toggle",
    apply: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v EnableActivityFeed /t REG_DWORD /d 0 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v PublishUserActivities /t REG_DWORD /d 0 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v UploadUserActivities /t REG_DWORD /d 0 /f",
    revert: "reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v EnableActivityFeed /t REG_DWORD /d 1 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v PublishUserActivities /t REG_DWORD /d 1 /f; reg add \"HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System\" /v UploadUserActivities /t REG_DWORD /d 1 /f"
  },
  {
    id: "net_dns_cloudflare",
    category: "network",
    name: "Set Cloudflare DNS",
    description: "Sets 1.1.1.1 and 1.0.0.1 on active network adapters.",
    type: "action",
    actionLabel: "Apply",
    apply: "Get-NetAdapter | Where-Object { $_.Status -eq 'Up' } | ForEach-Object { Set-DnsClientServerAddress -InterfaceIndex $_.ifIndex -ServerAddresses ('1.1.1.1','1.0.0.1') }; Write-Output 'DNS set to Cloudflare'"
  },
  {
    id: "net_dns_reset",
    category: "network",
    name: "Reset DNS to automatic",
    description: "Restores automatic (DHCP) DNS on active adapters.",
    type: "action",
    actionLabel: "Reset",
    apply: "Get-NetAdapter | Where-Object { $_.Status -eq 'Up' } | ForEach-Object { Set-DnsClientServerAddress -InterfaceIndex $_.ifIndex -ResetServerAddresses }; Write-Output 'DNS reset to automatic'"
  },
  {
    id: 'privacy_telemetry',
    category: 'privacy',
    name: 'Disable telemetry (policy)',
    description: 'Sets telemetry policies to the lowest allowed level.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 1 /f'
  },
  {
    id: 'privacy_advertising_id',
    category: 'privacy',
    name: 'Disable advertising ID',
    description: 'Turns off the advertising ID used for cross-app personalization.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo" /v Enabled /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\AdvertisingInfo" /v DisabledByGroupPolicy /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo" /v Enabled /t REG_DWORD /d 1 /f; reg delete "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\AdvertisingInfo" /v DisabledByGroupPolicy /f'
  },
  {
    id: 'privacy_tailored',
    category: 'privacy',
    name: 'Disable tailored experiences',
    description: 'Disables personalized tips and recommendations based on your data.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Privacy" /v TailoredExperiencesWithDiagnosticDataEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Privacy" /v TailoredExperiencesWithDiagnosticDataEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'privacy_activity_history',
    category: 'privacy',
    name: 'Disable activity history',
    description: 'Prevents Windows from collecting and storing activity history.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v PublishUserActivities /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v UploadUserActivities /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v EnableActivityFeed /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v PublishUserActivities /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v UploadUserActivities /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System" /v EnableActivityFeed /t REG_DWORD /d 1 /f'
  },
  {
    id: 'privacy_feedback',
    category: 'privacy',
    name: 'Disable feedback prompts',
    description: 'Stops Windows from asking for feedback.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Siuf\\Rules" /v NumberOfSIUFInPeriod /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Siuf\\Rules" /v PeriodInNanoSeconds /t REG_DWORD /d 0 /f',
    revert: 'reg delete "HKCU\\Software\\Microsoft\\Siuf\\Rules" /v NumberOfSIUFInPeriod /f; reg delete "HKCU\\Software\\Microsoft\\Siuf\\Rules" /v PeriodInNanoSeconds /f'
  },
  {
    id: 'privacy_location',
    category: 'privacy',
    name: 'Disable location services',
    description: 'Turns off system location services for privacy.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\LocationAndSensors" /v DisableLocation /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\LocationAndSensors" /v DisableLocation /t REG_DWORD /d 0 /f'
  },
  {
    id: 'privacy_bing_search',
    category: 'privacy',
    name: 'Disable Bing in Windows Search',
    description: 'Removes web/Bing results from Windows Search.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer" /v DisableSearchBoxSuggestions /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Search" /v BingSearchEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg delete "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer" /v DisableSearchBoxSuggestions /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Search" /v BingSearchEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'privacy_copilot',
    category: 'privacy',
    name: 'Disable Copilot',
    description: 'Turns off Windows Copilot integration where supported.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot" /v TurnOffWindowsCopilot /t REG_DWORD /d 1 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsCopilot" /v TurnOffWindowsCopilot /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Policies\\Microsoft\\Windows\\WindowsCopilot" /v TurnOffWindowsCopilot /t REG_DWORD /d 0 /f; reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsCopilot" /v TurnOffWindowsCopilot /t REG_DWORD /d 0 /f'
  },
  {
    id: 'privacy_search_highlights',
    category: 'privacy',
    name: 'Disable search highlights',
    description: 'Removes trending and suggested content from Windows Search.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\SearchSettings" /v IsDynamicSearchBoxEnabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\SearchSettings" /v IsDynamicSearchBoxEnabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'privacy_consumer_features',
    category: 'privacy',
    name: 'Disable consumer features',
    description: 'Stops Windows from suggesting apps and promotions.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\CloudContent" /v DisableWindowsConsumerFeatures /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\CloudContent" /v DisableWindowsConsumerFeatures /t REG_DWORD /d 0 /f'
  },
  {
    id: 'privacy_lock_screen_tips',
    category: 'privacy',
    name: 'Disable lock screen tips',
    description: 'Removes tips and suggestions from the lock screen.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338387Enabled /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338389Enabled /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338387Enabled /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\ContentDeliveryManager" /v SubscribedContent-338389Enabled /t REG_DWORD /d 1 /f'
  },
  {
    id: 'net_flush_dns',
    category: 'network',
    name: 'Flush DNS cache',
    description: 'Clears the DNS resolver cache.',
    type: 'action',
    actionLabel: 'Run',
    apply: 'ipconfig /flushdns'
  },
  {
    id: 'net_reset_winsock',
    category: 'network',
    name: 'Reset Winsock',
    description: 'Resets Winsock catalog (restart may be required).',
    type: 'action',
    actionLabel: 'Run',
    apply: 'netsh winsock reset'
  },
  {
    id: 'net_reset_ip',
    category: 'network',
    name: 'Reset TCP/IP stack',
    description: 'Resets TCP/IP stack settings (restart may be required).',
    type: 'action',
    actionLabel: 'Run',
    apply: 'netsh int ip reset'
  },
  {
    id: 'net_tcp_autotuning',
    category: 'network',
    name: 'Set TCP autotuning to normal',
    description: 'Restores the default TCP autotuning level for stability and speed.',
    type: 'action',
    actionLabel: 'Apply',
    apply: 'netsh int tcp set global autotuninglevel=normal'
  },
  {
    id: 'net_dns_cloudflare',
    category: 'network',
    name: 'Set DNS to Cloudflare (all adapters)',
    description: 'Sets DNS servers to 1.1.1.1 and 1.0.0.1 on active adapters.',
    type: 'action',
    actionLabel: 'Apply',
    apply: "$adapters = Get-NetAdapter | Where-Object { $_.Status -eq 'Up' }; foreach ($a in $adapters) { Set-DnsClientServerAddress -InterfaceIndex $a.ifIndex -ServerAddresses ('1.1.1.1','1.0.0.1') }"
  },
  {
    id: 'net_dns_google',
    category: 'network',
    name: 'Set DNS to Google (all adapters)',
    description: 'Sets DNS servers to 8.8.8.8 and 8.8.4.4 on active adapters.',
    type: 'action',
    actionLabel: 'Apply',
    apply: "$adapters = Get-NetAdapter | Where-Object { $_.Status -eq 'Up' }; foreach ($a in $adapters) { Set-DnsClientServerAddress -InterfaceIndex $a.ifIndex -ServerAddresses ('8.8.8.8','8.8.4.4') }"
  },
  {
    id: 'net_dns_auto',
    category: 'network',
    name: 'Set DNS to automatic (DHCP)',
    description: 'Restores automatic DNS settings on active adapters.',
    type: 'action',
    actionLabel: 'Apply',
    apply: "$adapters = Get-NetAdapter | Where-Object { $_.Status -eq 'Up' }; foreach ($a in $adapters) { Set-DnsClientServerAddress -InterfaceIndex $a.ifIndex -ResetServerAddresses }"
  },
  {
    id: 'cleanup_temp',
    category: 'cleanup',
    name: 'Clean user temp files',
    description: 'Deletes files from the current user temp folder.',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Remove-Item -Path \"$env:TEMP\\*\" -Recurse -Force -ErrorAction SilentlyContinue; Write-Output 'Temp cleaned'"
  },
  {
    id: 'cleanup_windows_temp',
    category: 'cleanup',
    name: 'Clean Windows temp folder',
    description: 'Deletes files from C:\\Windows\\Temp (admin required).',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Remove-Item -Path 'C:\\Windows\\Temp\\*' -Recurse -Force -ErrorAction SilentlyContinue; Write-Output 'Windows Temp cleaned'"
  },
  {
    id: 'cleanup_prefetch',
    category: 'cleanup',
    name: 'Clean Prefetch',
    description: 'Clears Prefetch files (safe, will rebuild automatically).',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Remove-Item -Path 'C:\\Windows\\Prefetch\\*' -Recurse -Force -ErrorAction SilentlyContinue; Write-Output 'Prefetch cleaned'"
  },
  {
    id: 'cleanup_recycle_bin',
    category: 'cleanup',
    name: 'Empty Recycle Bin',
    description: 'Empties the Recycle Bin for all drives.',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Clear-RecycleBin -Force -ErrorAction SilentlyContinue; Write-Output 'Recycle Bin emptied'"
  },
  {
    id: 'cleanup_update_cache',
    category: 'cleanup',
    name: 'Clear Windows Update cache',
    description: 'Stops update service, clears cache, and starts service again.',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Stop-Service wuauserv -Force -ErrorAction SilentlyContinue; Remove-Item -Path 'C:\\Windows\\SoftwareDistribution\\Download\\*' -Recurse -Force -ErrorAction SilentlyContinue; Start-Service wuauserv -ErrorAction SilentlyContinue; Write-Output 'Windows Update cache cleared'"
  },
  {
    id: 'cleanup_thumbnail_cache',
    category: 'cleanup',
    name: 'Clear thumbnail cache',
    description: 'Removes cached thumbnail images.',
    type: 'action',
    actionLabel: 'Clean',
    apply: "Get-ChildItem -Path \"$env:LOCALAPPDATA\\Microsoft\\Windows\\Explorer\" -Filter 'thumbcache_*.db' -ErrorAction SilentlyContinue | Remove-Item -Force -ErrorAction SilentlyContinue; Write-Output 'Thumbnail cache cleared'"
  },
  {
    id: 'sys_show_extensions',
    category: 'system',
    name: 'Show file extensions',
    description: 'Shows file extensions for known file types in Explorer.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v HideFileExt /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v HideFileExt /t REG_DWORD /d 1 /f'
  },
  {
    id: 'sys_hidden_files',
    category: 'system',
    name: 'Show hidden files',
    description: 'Shows hidden files and folders in Explorer.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Hidden /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v Hidden /t REG_DWORD /d 2 /f'
  },
  {
    id: 'sys_dark_mode',
    category: 'system',
    name: 'Enable dark mode',
    description: 'Enables dark mode for apps and system UI.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v AppsUseLightTheme /t REG_DWORD /d 0 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v SystemUsesLightTheme /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v AppsUseLightTheme /t REG_DWORD /d 1 /f; reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v SystemUsesLightTheme /t REG_DWORD /d 1 /f'
  },
  {
    id: 'sys_classic_context_menu',
    category: 'system',
    name: 'Classic context menu (Windows 11)',
    description: 'Restores the classic right-click context menu on Windows 11.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32" /f /ve',
    revert: 'reg delete "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}" /f'
  },
  {
    id: 'sys_widgets',
    category: 'system',
    name: 'Disable widgets',
    description: 'Disables the Widgets feature on the taskbar.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Dsh" /v AllowNewsAndInterests /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Dsh" /v AllowNewsAndInterests /t REG_DWORD /d 1 /f'
  },
  {
    id: 'sys_this_pc_desktop',
    category: 'system',
    name: 'Show This PC on desktop',
    description: 'Adds the This PC icon to the desktop.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\HideDesktopIcons\\NewStartPanel" /v "{20D04FE0-3AEA-1069-A2D8-08002B30309D}" /t REG_DWORD /d 0 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\HideDesktopIcons\\NewStartPanel" /v "{20D04FE0-3AEA-1069-A2D8-08002B30309D}" /t REG_DWORD /d 1 /f'
  },
  {
    id: 'sys_restart_explorer',
    category: 'system',
    name: 'Restart Explorer',
    description: 'Restarts Windows Explorer to apply visual changes.',
    type: 'action',
    actionLabel: 'Restart',
    apply: "Stop-Process -Name explorer -Force; Start-Process explorer.exe; Write-Output 'Explorer restarted'"
  },
  {
    id: 'sys_open_startup_apps',
    category: 'system',
    name: 'Open Startup Apps settings',
    description: 'Opens Windows settings to manage startup apps.',
    type: 'action',
    actionLabel: 'Open',
    apply: "Start-Process 'ms-settings:startupapps'; Write-Output 'Opened Startup Apps settings'"
  },
  {
    id: 'sys_open_windows_update',
    category: 'system',
    name: 'Open Windows Update settings',
    description: 'Opens Windows Update settings.',
    type: 'action',
    actionLabel: 'Open',
    apply: "Start-Process 'ms-settings:windowsupdate'; Write-Output 'Opened Windows Update settings'"
  },
  {
    id: 'sys_verbose_status',
    category: 'system',
    name: 'Verbose logon/status messages',
    description: 'Shows detailed status messages during sign-in and shutdown.',
    type: 'toggle',
    apply: 'reg add "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" /v VerboseStatus /t REG_DWORD /d 1 /f',
    revert: 'reg delete "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" /v VerboseStatus /f'
  },
  {
    id: 'sys_clock_seconds',
    category: 'system',
    name: 'Show seconds in taskbar clock',
    description: 'Shows seconds on the Windows 11 taskbar clock.',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v ShowSecondsInSystemClock /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v ShowSecondsInSystemClock /t REG_DWORD /d 0 /f'
  },
  {
    id: 'sys_end_task',
    category: 'system',
    name: 'Enable End Task on taskbar',
    description: 'Adds an End Task option to taskbar app icons (Windows 11).',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced\\TaskbarDeveloperSettings" /v TaskbarEndTask /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced\\TaskbarDeveloperSettings" /v TaskbarEndTask /t REG_DWORD /d 0 /f'
  },
  {
    id: 'sys_clipboard_history',
    category: 'system',
    name: 'Enable clipboard history',
    description: 'Enables Windows clipboard history (Win + V).',
    type: 'toggle',
    apply: 'reg add "HKCU\\Software\\Microsoft\\Clipboard" /v EnableClipboardHistory /t REG_DWORD /d 1 /f',
    revert: 'reg add "HKCU\\Software\\Microsoft\\Clipboard" /v EnableClipboardHistory /t REG_DWORD /d 0 /f'
  },
  {
    id: 'sys_rebuild_icon_cache',
    category: 'system',
    name: 'Rebuild icon cache',
    description: 'Clears Windows icon cache and restarts Explorer to refresh icons.',
    type: 'action',
    actionLabel: 'Run',
    apply: "Stop-Process -Name explorer -Force; Remove-Item \"$env:LOCALAPPDATA\\IconCache.db\" -Force -ErrorAction SilentlyContinue; Remove-Item \"$env:LOCALAPPDATA\\Microsoft\\Windows\\Explorer\\iconcache*\" -Force -ErrorAction SilentlyContinue; Remove-Item \"$env:LOCALAPPDATA\\Microsoft\\Windows\\Explorer\\thumbcache*\" -Force -ErrorAction SilentlyContinue; Start-Process explorer.exe; Write-Output 'Icon cache rebuilt'"
  },
  {
    id: 'sys_restore_point',
    category: 'system',
    name: 'Create restore point',
    description: 'Creates a system restore point named Ascend Tweaker.',
    type: 'action',
    actionLabel: 'Create',
    apply: "Enable-ComputerRestore -Drive 'C:\\' -ErrorAction SilentlyContinue; Checkpoint-Computer -Description 'Ascend Tweaker' -RestorePointType 'MODIFY_SETTINGS' -ErrorAction Stop; Write-Output 'Restore point created'"
  }
]

const state = {
  applied: {},
  settings: { minimizeToTray: true, runOnStartup: false },
  history: []
}

function $(id) { return document.getElementById(id) }

function nowLabel() {
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function log(message, type, detail) {
  const box = document.getElementById('log')
  if (!box) return
  const empty = box.querySelector('.log-empty')
  if (empty) empty.remove()
  const item = document.createElement('div')
  item.className = 'log-item ' + (type || '')
  const top = document.createElement('div')
  top.className = 'log-top'
  const title = document.createElement('div')
  title.className = 'log-title'
  title.textContent = message
  const time = document.createElement('div')
  time.className = 'log-time'
  time.textContent = nowLabel()
  top.appendChild(title)
  top.appendChild(time)
  const msg = document.createElement('div')
  msg.className = 'log-msg'
  msg.textContent = detail || ''
  item.appendChild(top)
  if (detail) item.appendChild(msg)
  box.prepend(item)
}

function setEmptyLog() {
  const box = document.getElementById('log')
  if (!box) return
  box.innerHTML = ''
  const empty = document.createElement('div')
  empty.className = 'log-empty'
  empty.textContent = 'No actions yet.'
  box.appendChild(empty)
}

function updateStats() {
  const total = document.getElementById('statTotal')
  const applied = document.getElementById('statApplied')
  if (total) total.textContent = String(TWEAKS.length)
  const appliedCount = Object.keys(state.applied).filter((k) => state.applied[k]).length
  if (applied) applied.textContent = String(appliedCount)
  const appliedDash = document.getElementById('dashApplied')
  if (appliedDash) appliedDash.textContent = String(appliedCount)
  const ring = document.getElementById('dashRing')
  const ringLabel = document.getElementById('dashRingLabel')
  if (ring || ringLabel) {
    const totalCount = TWEAKS.length || 1
    const pct = Math.round((appliedCount / totalCount) * 100)
    const circumference = 2 * Math.PI * 19
    if (ring) {
      ring.style.strokeDasharray = String(circumference)
      ring.style.strokeDashoffset = String(circumference * (1 - pct / 100))
    }
    if (ringLabel) ringLabel.textContent = pct + '%'
  }
  updateDashCounts()
}

async function persist() {
  try {
    await window.ascend.saveState(state)
  } catch (error) {
    log('Failed to save state', 'err', String(error))
  }
}

function renderTweaks() {
  const groups = {}
  for (const tweak of TWEAKS) {
    if (!groups[tweak.category]) groups[tweak.category] = []
    groups[tweak.category].push(tweak)
  }
  for (const category of Object.keys(groups)) {
    const list = $('list-' + category)
    if (!list) continue
    const items = groups[category].slice().sort((a, b) => a.name.localeCompare(b.name))
    list.innerHTML = ''
    for (const tweak of items) {
      list.appendChild(renderTweakCard(tweak))
    }
  }
  updateDashCounts()
}

function updateDashCounts() {
  const byCat = (cats) => TWEAKS.filter(t => cats.includes(t.category)).length
  const appliedByCat = (cats) => TWEAKS.filter(t => cats.includes(t.category) && state.applied[t.id]).length
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val) }
  set('count-optimize', byCat(['performance','gaming']))
  set('count-privacy', byCat(['privacy','network']))
  set('count-maintenance', byCat(['cleanup','system']))
  set('count-all', TWEAKS.length)
  const subOpt = document.querySelector('[data-goto="optimize"] .dash-tile-sub')
  const subPriv = document.querySelector('[data-goto="privacy"] .dash-tile-sub')
  const subMaint = document.querySelector('[data-goto="maintenance"] .dash-tile-sub')
  if (subOpt) subOpt.textContent = appliedByCat(['performance','gaming']) + ' applied / ' + byCat(['performance','gaming']) + ' tweaks'
  if (subPriv) subPriv.textContent = appliedByCat(['privacy','network']) + ' applied / ' + byCat(['privacy','network']) + ' tweaks'
  if (subMaint) subMaint.textContent = appliedByCat(['cleanup','system']) + ' applied / ' + byCat(['cleanup','system']) + ' tweaks'
}

function renderTweakCard(tweak) {
  const card = document.createElement('div')
  card.className = 'tweak-card'
  card.dataset.id = tweak.id
  card.dataset.category = tweak.category

  const main = document.createElement('div')
  main.className = 'tweak-main'

  const nameRow = document.createElement('div')
  nameRow.className = 'tweak-name-row'

  const dot = document.createElement('span')
  dot.className = 'status-dot' + (state.applied[tweak.id] ? ' on' : '')
  dot.id = 'dot-' + tweak.id

  const name = document.createElement('div')
  name.className = 'tweak-name'
  name.textContent = tweak.name

  const badge = document.createElement('span')
  badge.className = 'tweak-badge'
  badge.textContent = tweak.type === 'toggle' ? 'TOGGLE' : 'ACTION'

  nameRow.appendChild(dot)
  nameRow.appendChild(name)
  nameRow.appendChild(badge)
  const tags = []
  if (tweak.recommended) tags.push({text:'Recommended', cls:'tag tag-rec'})
  if (tweak.restart) tags.push({text:'Restart', cls:'tag'})
  if (tweak.risk === 'Advanced') tags.push({text:'Advanced', cls:'tag tag-warn'})
  tags.forEach(t => { const el=document.createElement('span'); el.className=t.cls; el.textContent=t.text; nameRow.appendChild(el) })

  const desc = document.createElement('div')
  desc.className = 'tweak-desc'
  desc.textContent = tweak.description

  const meta = document.createElement('div')
  meta.className = 'tweak-meta'
  const metaParts = []
  metaParts.push(tweak.type === 'toggle' ? (state.applied[tweak.id] ? 'Applied' : 'Not applied') : 'Action')
  if (tweak.restart) metaParts.push('Restart required')
  if (tweak.risk) metaParts.push(tweak.risk)
  meta.textContent = metaParts.join(' • ')
  meta.id = 'meta-' + tweak.id

  main.appendChild(nameRow)
  main.appendChild(desc)
  main.appendChild(meta)

  const actions = document.createElement('div')
  actions.className = 'tweak-actions'

  if (tweak.type === 'toggle') {
    const wrap = document.createElement('button')
    wrap.className = 'switch' + (state.applied[tweak.id] ? ' on' : '')
    wrap.id = 'btn-' + tweak.id
    wrap.setAttribute('role', 'switch')
    wrap.setAttribute('aria-checked', state.applied[tweak.id] ? 'true' : 'false')
    wrap.setAttribute('aria-label', tweak.name)
    const knob = document.createElement('span')
    knob.className = 'switch-knob'
    wrap.appendChild(knob)
    wrap.addEventListener('click', () => handleToggle(tweak))
    actions.appendChild(wrap)
  } else {
    const btn = document.createElement('button')
    btn.className = 'pill action'
    btn.textContent = tweak.actionLabel || 'Run'
    btn.id = 'btn-' + tweak.id
    btn.addEventListener('click', () => handleAction(tweak))
    actions.appendChild(btn)
  }

  card.appendChild(main)
  card.appendChild(actions)
  return card
}

async function runTweakCommand(command) {
  const result = await window.ascend.runCommand(command)
  return result || { ok: false, error: 'Unknown error' }
}

function pushHistory(entry) {
  state.history = Array.isArray(state.history) ? state.history : []
  state.history.unshift(entry)
  state.history = state.history.slice(0, 20)
}

async function undoLast() {
  const list = Array.isArray(state.history) ? state.history : []
  const last = list.find((h) => h && h.undoCommand && !h.undone)
  if (!last) {
    log('Nothing to undo', 'err', 'No reversible action in history.')
    return
  }
  const result = await runTweakCommand(last.undoCommand)
  if (result.ok) {
    if (last.tweakId) {
      state.applied[last.tweakId] = !!last.undoAppliedState
      const btn = document.getElementById('btn-' + last.tweakId)
      const meta = document.getElementById('meta-' + last.tweakId)
      if (btn && btn.classList.contains('switch')) {
        btn.classList.toggle('on', !!state.applied[last.tweakId])
        btn.setAttribute('aria-checked', state.applied[last.tweakId] ? 'true' : 'false')
      }
      if (meta) meta.textContent = state.applied[last.tweakId] ? 'Status: applied' : 'Status: not applied'
    }
    last.undone = true
    updateStats()
    await persist()
    log('Undone: ' + (last.name || 'action'), 'ok', result.output || 'Done')
  } else {
    log('Undo failed: ' + (last.name || 'action'), 'err', result.error || result.output || 'Command failed')
  }
}

async function handleToggle(tweak) {
  const btn = $('btn-' + tweak.id)
  const meta = $('meta-' + tweak.id)
  const dot = $('dot-' + tweak.id)
  if (!btn) return
  const next = !state.applied[tweak.id]
  const command = next ? tweak.apply : tweak.revert

  btn.classList.add('busy')
  const result = await runTweakCommand(command)
  btn.classList.remove('busy')

  if (result.ok) {
    state.applied[tweak.id] = next
    btn.classList.toggle('on', next)
    btn.setAttribute('aria-checked', next ? 'true' : 'false')
    if (meta) meta.textContent = next ? 'Status: applied' : 'Status: not applied'
    if (dot) dot.classList.toggle('on', next)
    pushHistory({
      name: tweak.name,
      tweakId: tweak.id,
      undoCommand: next ? tweak.revert : tweak.apply,
      undoAppliedState: !next,
      time: Date.now()
    })
    updateStats()
    await persist()
    log((next ? 'Applied: ' : 'Reverted: ') + tweak.name, 'ok', result.output || 'Done')
  } else {
    btn.classList.toggle('on', !!state.applied[tweak.id])
    btn.setAttribute('aria-checked', state.applied[tweak.id] ? 'true' : 'false')
    log('Failed: ' + tweak.name, 'err', result.error || result.output || 'Command failed')
  }
}


const PROFILES = {
  performance: ['perf_visual_effects','perf_transparency','perf_animations','perf_startup_delay','perf_background_apps','perf_power_throttling','perf_widgets','perf_tips','perf_search_web','perf_sysmain','perf_wer','perf_network_throttling','perf_system_responsiveness','perf_maintenance','perf_edge_preload','perf_start_ads','perf_app_tracking'],
  gaming: ['gaming_game_mode','gaming_game_dvr','gaming_hags','gaming_mouse_accel','gaming_fullscreen_opt','gaming_priority','perf_game_priority','gaming_nagle','perf_network_throttling','perf_system_responsiveness','perf_power_throttling'],
  privacy: ['privacy_telemetry','privacy_advertising_id','privacy_cortana','privacy_copilot','privacy_recall','privacy_location','privacy_activity','perf_diagtrack','perf_delivery_opt'],
  balanced: ['perf_visual_effects','perf_transparency','perf_startup_delay','perf_background_apps','perf_widgets','perf_tips','perf_edge_preload','gaming_game_dvr','privacy_advertising_id','privacy_copilot']
}

async function applyProfile(name) {
  const ids = PROFILES[name] || []
  const tweaks = ids.map(id => TWEAKS.find(t => t && t.id === id && t.type === 'toggle')).filter(Boolean)
  let okCount = 0
  for (const tweak of tweaks) {
    if (state.applied[tweak.id]) continue
    const result = await runTweakCommand(tweak.apply)
    if (result.ok) {
      state.applied[tweak.id] = true
      const btn = document.getElementById('btn-' + tweak.id)
      const meta = document.getElementById('meta-' + tweak.id)
      if (btn && btn.classList.contains('switch')) { btn.classList.add('on'); btn.setAttribute('aria-checked','true') }
      if (meta) meta.textContent = 'Status: applied'
      pushHistory({ name: tweak.name, tweakId: tweak.id, undoCommand: tweak.revert, undoAppliedState: false, time: Date.now() })
      okCount++
    }
  }
  updateStats()
  await persist()
  log('Profile applied: ' + name, 'ok', okCount + ' tweaks applied')
}
async function handleAction(tweak) {
  const btn = $('btn-' + tweak.id)
  if (!btn) return
  const confirm = await window.ascend.confirm({
    title: 'Run action',
    message: tweak.name,
    detail: 'This action will run immediately.'
  })
  if (!confirm || !confirm.confirmed) return

  btn.classList.add('busy')
  const old = btn.textContent
  btn.textContent = 'Running'
  const result = await runTweakCommand(tweak.apply)
  btn.classList.remove('busy')
  btn.textContent = old
  if (result.ok) {
    log('Completed: ' + tweak.name, 'ok', result.output || 'Done')
  } else {
    log('Failed: ' + tweak.name, 'err', result.error || result.output || 'Command failed')
  }
}

function showPage(page) {
  const items = Array.from(document.querySelectorAll('.nav-item'))
  items.forEach((i) => i.classList.toggle('active', i.dataset.page === page))
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === 'page-' + page))
  const meta = PAGES[page]
  if (meta) {
    const t = document.getElementById('pageTitle')
    const sub = document.getElementById('pageSubtitle')
    const e = document.getElementById('pageEyebrow')
    if (t) t.textContent = meta.title
    if (sub) sub.textContent = meta.subtitle
    if (e) e.textContent = meta.eyebrow || ''
  }
  const back = document.getElementById('btnBack')
  if (back) back.classList.toggle('show', page !== 'dashboard')
  const search = document.querySelector('.search-wrap')
  if (search) search.style.display = page === 'dashboard' ? 'none' : ''
}

function setupNav() {
  const items = Array.from(document.querySelectorAll('.nav-item'))
  items.forEach((item) => {
    item.addEventListener('click', () => {
      const page = item.dataset.page
      if (!page) return
      showPage(page)
    })
  })
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => {
      const page = el.getAttribute('data-goto')
      if (page) showPage(page)
    })
  })
  const back = document.getElementById('btnBack')
  if (back) back.addEventListener('click', () => showPage('dashboard'))
  const chips = document.getElementById('optimizeChips')
  if (chips) {
    chips.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip))
        const page = document.getElementById('page-optimize')
        if (page) page.setAttribute('data-filter', chip.dataset.filter || 'all')
      })
    })
  }
  const hw = document.getElementById('tileHardware')
  if (hw) hw.addEventListener('click', () => {
    const panel = document.getElementById('systemInfo')
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' })
    refreshInfo().catch(() => {})
  })
  ;['performance','gaming','privacy','balanced'].forEach((name) => {
    const btn = document.getElementById('profile-' + name)
    if (btn) btn.addEventListener('click', async () => {
      btn.classList.add('busy')
      try { await applyProfile(name) } finally { btn.classList.remove('busy') }
    })
  })
}

async function refreshInfo() {
  const box = document.getElementById('systemInfo')
  if (!box) return
  const render = (rows) => {
    box.innerHTML = ''
    for (const [k, v] of rows) {
      const row = document.createElement('div')
      row.className = 'info-row'
      const key = document.createElement('span')
      key.className = 'info-key'
      key.textContent = k
      const val = document.createElement('span')
      val.className = 'info-val'
      val.textContent = v
      row.appendChild(key)
      row.appendChild(val)
      box.appendChild(row)
    }
  }

  const rows = [
    ['App version', '0.0.31'],
    ['System', 'Reading...']
  ]
  render(rows)

  try {
    if (window.ascend && typeof window.ascend.getInfo === 'function') {
      const info = await Promise.race([
        window.ascend.getInfo(),
        new Promise((resolve) => setTimeout(() => resolve(null), 2500))
      ])
      if (info) {
        rows[0] = ['App version', info.version || '0.0.31']
        rows[1] = ['Platform', (info.platform || '') + ' ' + (info.arch || '')]
        rows[2] = ['Administrator', info.isAdmin ? 'Yes' : 'No']
        const v = document.getElementById('appVersion')
        if (v && info.version) v.textContent = 'v' + info.version
        render(rows)
      }
    }
  } catch (e) {}

  try {
    if (window.ascend && typeof window.ascend.runCommand === 'function') {
      const sys = await Promise.race([
        window.ascend.runCommand("$os = Get-CimInstance Win32_OperatingSystem; $cs = Get-CimInstance Win32_ComputerSystem; $cpu = Get-CimInstance Win32_Processor | Select-Object -First 1; $gpu = Get-CimInstance Win32_VideoController | Select-Object -First 1; $ram = [math]::Round($cs.TotalPhysicalMemory / 1GB, 1); Write-Output ($os.Caption + '|' + $os.Version + '|' + $cpu.Name + '|' + $ram + ' GB' + '|' + $gpu.Name)"),
        new Promise((resolve) => setTimeout(() => resolve(null), 5000))
      ])
      if (sys && sys.ok && sys.output) {
        const parts = String(sys.output).trim().split('|')
        rows.push(['Windows', parts[0] || 'Unknown'])
        rows.push(['CPU', parts[2] || 'Unknown'])
        rows.push(['GPU', parts[4] || 'Unknown'])
        rows.push(['RAM', parts[3] || 'Unknown'])
        render(rows)
        return
      }
    }
  } catch (e) {}

  if (rows.length < 4) {
    rows.push(['System', 'Unavailable'])
    render(rows)
  }
}

function setupQuickActions() {
  const bind = (id, tweakId) => {
    const el = document.getElementById(id)
    if (!el) return
    el.addEventListener('click', () => {
      const t = TWEAKS.find((x) => x.id === tweakId)
      if (t) handleAction(t)
    })
  }
  bind('quickRestorePoint', 'sys_restore_point')
  bind('quickFlushDns', 'net_flush_dns')
  bind('quickTemp', 'cleanup_temp')
  bind('quickUltimatePlan', 'perf_ultimate_plan')
}

function setupSearch() {
  const input = $('searchInput')
  if (!input) return
  const apply = () => {
    const q = input.value.trim().toLowerCase()
    const cards = Array.from(document.querySelectorAll('.tweak-card'))
    cards.forEach((card) => {
      const id = card.dataset.id || ''
      const tweak = TWEAKS.find((t) => t.id === id)
      const hay = tweak ? (tweak.name + ' ' + tweak.description + ' ' + tweak.category).toLowerCase() : card.textContent.toLowerCase()
      const match = !q || hay.includes(q)
      card.style.display = match ? '' : 'none'
    })
    document.querySelectorAll('.section-block').forEach((block) => {
      const visible = Array.from(block.querySelectorAll('.tweak-card')).some((card) => card.style.display !== 'none')
      block.style.display = visible ? '' : 'none'
    })
    document.querySelectorAll('.page').forEach((page) => {
      if (page.id === 'page-dashboard') return
      const visible = Array.from(page.querySelectorAll('.tweak-card')).some((card) => card.style.display !== 'none')
      let empty = page.querySelector('.empty-state')
      if (!visible) {
        if (!empty) {
          empty = document.createElement('div')
          empty.className = 'empty-state'
          empty.textContent = 'No tweaks match your search.'
          page.appendChild(empty)
        }
      } else if (empty) {
        empty.remove()
      }
    })
  }
  input.addEventListener('input', apply)
}

function setupTopbar() {
  const closeBtn = document.getElementById('btnClose')
  if (closeBtn) closeBtn.addEventListener('click', () => window.close())
  const minBtn = document.getElementById('btnMinimize')
  if (minBtn) minBtn.addEventListener('click', async () => { await window.ascend.minimize() })
  const quitBtn = document.getElementById('btnQuit')
  if (quitBtn) quitBtn.addEventListener('click', async () => { await window.ascend.quit() })
  const refreshBtn = document.getElementById('btnRefreshInfo')
  if (refreshBtn) refreshBtn.addEventListener('click', refreshInfo)
  const clearBtn = document.getElementById('btnClearLog')
  if (clearBtn) clearBtn.addEventListener('click', setEmptyLog)
  const undoBtn = document.getElementById('btnUndoLast')
  if (undoBtn) undoBtn.addEventListener('click', () => { undoLast().catch(() => {}) })
  const rpBtn = document.getElementById('btnRestorePointQuick')
  if (rpBtn) rpBtn.addEventListener('click', () => { const t = TWEAKS.find(x => x.id === 'sys_restore_point'); if (t) handleAction(t) })
  setupSearch()
}

async function loadState() {
  try {
    const saved = await window.ascend.getState()
    if (saved && typeof saved === 'object') {
      if (saved.applied && typeof saved.applied === 'object') state.applied = saved.applied
      if (saved.settings && typeof saved.settings === 'object') state.settings = { ...state.settings, ...saved.settings }
    }
  } catch (error) {}
}

async function init() {
  try { setupNav() } catch (e) { console.error(e) }
  try { setupTopbar() } catch (e) { console.error(e) }
  try { setupQuickActions() } catch (e) { console.error(e) }
  try { setEmptyLog() } catch (e) { console.error(e) }
  try { renderTweaks() } catch (e) { console.error(e) }
  try { updateStats() } catch (e) { console.error(e) }
  try { showPage('dashboard') } catch (e) { console.error(e) }
  try { loadState().then(() => { renderTweaks(); updateStats() }).catch(() => {}) } catch (e) {}
  try { refreshInfo().catch(() => {}) } catch (e) {}
}

window.addEventListener('error', (e) => {
  const box = document.getElementById('systemInfo')
  if (box) {
    const msg = (e && e.message) ? e.message : 'Script error'
    box.innerHTML = '<div class="info-row"><span class="info-key">Status</span><span class="info-val">' + msg + '</span></div>'
  }
})

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init) } else { init() }

















