# SD-WAN Fabric Manager CLI

A CLI platform that deploys, manages, and continuously validates multi-vendor SD-WAN fabrics across heterogeneous edge environments.

## Features

- **Multi-Vendor Edge Controller**: Abstracted API layer supporting Cisco vManage and VeloCloud Orchestrator.
- **Interactive Topology Canvas**: Real-time visualization of the SD-WAN fabric including hubs, branches, and overlay tunnels.
- **Unified Policy Engine**: Traffic steering and SLA-based path selection policies.
- **Synthetic Testing**: Continuous validation of fabric health using latency, jitter, and loss probes.
- **Zero-Touch Provisioning (ZTP)**: Standardized device onboarding and configuration management.
- **Configuration Drift Detection**: Automatic identification of config anomalies against golden templates.

## Installation

```bash
npm install
```

## Usage

### 1. Onboard a New Device (ZTP)
Use the `deploy` command to start the Zero-Touch Provisioning process.
```bash
node index.js deploy
```

### 2. Manage Fabric
List and manage devices across different vendors.
```bash
node index.js manage
```

### 3. Validate Fabric Health
Run synthetic probes (latency, jitter, loss) against a target.
```bash
node index.js validate <target_ip>
# Example:
node index.js validate 8.8.8.8
```

### 4. Detect Configuration Drift
Identify discrepancies between device configurations and golden templates.
```bash
node index.js drift
```

## Project Structure

- `src/controllers`: Vendor-specific logic (Cisco, VeloCloud).
- `src/services`: Synthetic testing and drift detection.
- `src/utils`: Policy engine and ZTP utilities.
