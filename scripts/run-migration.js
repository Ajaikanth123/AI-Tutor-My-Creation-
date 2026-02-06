const { execSync } = require('child_process');

console.log('Running lesson system migration...');

try {
  // Run the TypeScript migration script
  execSync('npx tsx scripts/migrate-lesson-system.ts', { 
    stdio: 'inherit',
    cwd: __dirname 
  });
  
  console.log('Migration completed successfully!');
} catch (error) {
  console.error('Migration failed:', error.message);
  process.exit(1);
}