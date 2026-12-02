---
description: Complete guide to installing ATK on Kylin OS using the deb package, including both graphical and command-line installation methods, launching, and removal.
order: 1
---

# deb Package

::: info Distribution Format
ATK for Kylin OS is distributed as a deb package in two variants — Kylin OS (x86_64) and Kylin OS (arm64) — both with the `.deb` extension.
:::

## Installation

### Prerequisites

- Operating system: Kylin OS V10 or later
- CPU architecture: x86_64 or arm64, matching the installation package
- The `dpkg` package manager must be installed (installed by default on Kylin OS)

The installation package maps to the CPU architecture as follows; run `uname -m` to confirm yours:

| `uname -m` output | Installation package |
|-------------------|----------------------|
| x86_64 | Kylin OS (x86_64) |
| aarch64 | Kylin OS (arm64) |

::: warning Important
The software will not start if the installation package does not match the system architecture.
:::

### Installing the deb Package

#### Method 1: Graphical Installation (Recommended)

Double-click the deb package to start the installation process automatically.

#### Method 2: Command-Line Installation

If the desktop environment cannot recognize the package, open a terminal and run:

```bash :no-line-numbers
sudo dpkg -i <deb-file-path>
```

::: info Package File Name
The package file name takes the form `ATK_<version>_<arch>.deb`; use the actual file name you downloaded.
:::

If you encounter dependency errors during installation, run the following command to fix dependencies and then reinstall:

```bash :no-line-numbers
sudo apt -f install
```

After installation, the software is deployed to `/opt/ATK` by default, and a shortcut is automatically created in the application menu. Newer deb packages place the main program in a version-named subdirectory under that directory (for example, `/opt/ATK/ATK-4.2.0-rc.1`), where `ATK.sh` resides.

::: tip Portable Use
If installing ATK on the system is not convenient, extract the deb package into a portable directory and run it directly; see [Portable Use](./免安装使用.md).
:::

### Launching the Software

Launch ATK from the application menu shortcut.

If the shortcut does not work, enter the directory containing ATK.sh and run the following command:

```bash :no-line-numbers
cd /opt/ATK/ATK-<version>
./ATK.sh
```

For older versions, ATK.sh sits directly under `/opt/ATK`; use that path instead.

### Software Registration

ATK is free to use, but **registration is required on first launch**. Without registration, the software features will not be available.

::: warning Important
Before registering, make sure you have obtained a Register Id. If you have not yet obtained one, refer to [How to Get a Register Id](../../03-ATK注册码获取指南/README.md).
:::

1. Launch the software. The **ATK License Agreement** dialog will appear automatically.
2. After reading the agreement carefully, check **I have carefully read this agreement**, and click <kbd>Agree</kbd> to enter the **ATK Registration** window.
3. The **Machine Code** in the registration window is generated automatically and does not need to be modified.
4. Enter the obtained Register Id in the input field, and click <kbd>Register</kbd> to activate.

## Uninstall

To uninstall ATK installed via the deb package, run one of the following commands:

```bash :no-line-numbers
sudo apt remove ATK
```

or

```bash :no-line-numbers
sudo dpkg -r ATK
```

::: warning Caution
Before uninstalling, make sure you have backed up any important data files (such as scenario files, reports, etc.). Data files generated during runtime are stored by default in the **ATK folder under the user's documents directory** (e.g., `~/文档/ATK/` or `~/Documents/ATK/`, depending on system settings), not in the installation directory.
:::
