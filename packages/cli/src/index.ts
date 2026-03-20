#!/usr/bin/env node
import { Command } from 'commander';
import { addCommand } from './commands/add.js';
import { diffCommand } from './commands/diff.js';
import { syncCommand } from './commands/sync.js';

const program = new Command();
program.name('forge').description('Forge CLI').version('0.1.0');

program.addCommand(addCommand);
program.addCommand(diffCommand);
program.addCommand(syncCommand);

program.parse();
