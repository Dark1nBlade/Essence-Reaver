#!/usr/bin/env node

const { Command } = require('commander');
const program = new Command();
const SyntheticTesting = require('./src/services/SyntheticTesting');
const DriftDetection = require('./src/services/DriftDetection');
const ZTP = require('./src/utils/ZTP');
const ControllerFactory = require('./src/controllers/ControllerFactory');

(async () => {
  const chalk = (await import('chalk')).default;
  const inquirer = (await import('inquirer')).default;

  program
    .name('sdwan-cli')
    .description('CLI for managing multi-vendor SD-WAN fabrics')
    .version('1.0.0');

  program.command('deploy')
    .description('Deploy SD-WAN fabric to edge environments')
    .action(async () => {
      console.log(chalk.blue('Starting deployment...'));
      const answers = await inquirer.prompt([
        { type: 'input', name: 'deviceId', message: 'Enter Device ID:' },
        { type: 'rawlist', name: 'vendor', message: 'Select Vendor:', choices: ['Cisco', 'VeloCloud'] }
      ]);
      const result = await ZTP.onboard(answers.deviceId, answers.vendor);
      if (result.success) {
        console.log(chalk.green(`Device ${answers.deviceId} onboarded successfully!`));
      }
    });

  program.command('manage')
    .description('Manage existing SD-WAN fabric')
    .action(async () => {
      console.log(chalk.green('Managing fabric...'));
      const answers = await inquirer.prompt([
        { type: 'rawlist', name: 'vendor', message: 'Select Vendor to manage:', choices: ['Cisco', 'VeloCloud'] }
      ]);
      const controller = ControllerFactory.getController(answers.vendor);
      const devices = await controller.getDevices();
      console.table(devices);
    });

  program.command('validate')
    .description('Continuously validate fabric health')
    .argument('<target>', 'target to probe')
    .action(async (target) => {
      console.log(chalk.yellow('Starting validation probes...'));
      const result = await SyntheticTesting.runProbe(target);
      console.table([result]);
    });

  program.command('drift')
    .description('Detect configuration drift')
    .action(() => {
      console.log(chalk.red('Checking for configuration drift...'));
      const current = 'interface GigabitEthernet1\n ip address 192.168.1.1 255.255.255.0';
      const golden = 'interface GigabitEthernet1\n ip address 10.0.0.1 255.255.255.0';
      const drift = DriftDetection.compareConfig(current, golden);
      if (drift.length > 0) {
        console.log(chalk.bold('Drift Detected:'));
        console.table(drift);
      } else {
        console.log(chalk.green('Configuration is in sync.'));
      }
    });

  program.parse();
})();
