---
title: "Windows Registry"
description: "Some useful registry keys"
pubDate: "Dec 24 2026"
updatedDate: "Dec 24 2026"
heroImage: "/help_key_F1.jpg"
---

## Valid on Windows 11

- **SID list:** `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList`
- **AppLocker:** `HKLM\Software\Policies\Microsoft\Windows\SrpV2`
- **UAC:**
  - `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System\EnableLUA`
  - `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System\ConsentPromptBehaviorAdmin`
  - `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System\PromptOnSecureDesktop`
- **Group Policy loopback:** `HKLM\SOFTWARE\Policies\Microsoft\Windows\System` → `UserPolicyMode` (Replace = 2, Merge = 1)
- **Group Policy debugging:** `HKLM\Software\Microsoft\Windows NT\CurrentVersion\Diagnostics` → `GPSvcDebugLevel` = `dword:00030002`
- **Group Policy Software Installation (legacy):** `HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Group Policy\AppMgmt`
- **Fast Logon Optimization (policy):** `Computer Configuration\Administrative Templates\System\Logon\Always wait for the network at computer startup and logon`
- **Wait for network at logon:** `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon` → `GpNetworkStartTimeoutPolicyValue` (seconds)
- **Cached logons:** `HKLM\Software\Microsoft\Windows NT\CurrentVersion\Winlogon` → `CachedLogonsCount`
- **Full dump configuration:** `HKLM\SYSTEM\CurrentControlSet\Control\CrashControl` → `CrashDumpEnabled` (1 = complete memory dump)
- **System environment variables:** `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment`
- **Keyboard parameters:**
  - USB: `HKLM\SYSTEM\CurrentControlSet\services\kbdhid`
  - PS/2: `HKLM\SYSTEM\CurrentControlSet\services\i8042prt`
- **Pending file renames:** `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager` → `PendingFileRenameOperations`
- **Mapped drives:** `HKCU\Network`
- **Folder redirection and shell folders:** `HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Shell Folders` (User Shell Folders is the authoritative key)
- **Printers (spooler):**
  - `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Print\Printers\`
  - `HKLM\SYSTEM\CurrentControlSet\Control\Print\Monitors\`
  - `HKLM\SYSTEM\CurrentControlSet\Control\Print\Printers`
- **Printers (user settings):**
  - `HKCU\Software\Microsoft\Windows NT\CurrentVersion\Windows` (Device)
  - `HKCU\Software\Microsoft\Windows NT\CurrentVersion\Devices`
  - `HKCU\Printers`
- **Point and Print:** `HKLM\SOFTWARE\Policies\Microsoft\Windows NT\Printers\PointAndPrint` (also check `RestrictDriverInstallationToAdministrators`)
- **IPv6:** `HKLM\SYSTEM\CurrentControlSet\Services\Tcpip6\Parameters\` → `DisabledComponents` (0xFF disables IPv6 except loopback; Microsoft recommends against it)
- **MSTSC history:** `HKCU\Software\Microsoft\Terminal Server Client\Default`
- **Explorer default view:** `HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced` → `LaunchTo` (1 = This PC, 2 = Quick access, 3 = Downloads, 4 = OneDrive)
- **Auto Play:** `HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\AutoplayHandlers\EventHandlersDefaultSelection`