import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.models.User || mongoose.model('User', UserSchema);

const JobSchema = new mongoose.Schema({}, { strict: false });
const Job = mongoose.models.Job || mongoose.model('Job', JobSchema);

const ApplicationSchema = new mongoose.Schema({}, { strict: false });
const Application = mongoose.models.Application || mongoose.model('Application', ApplicationSchema);

const logFile = path.join(__dirname, 'diagnose_output.txt');
const log = (msg) => {
    fs.appendFileSync(logFile, msg + '\n');
};

const diagnose = async () => {
    try {
        fs.writeFileSync(logFile, '--- DIAGNOSTICS START ---\n');

        await mongoose.connect(process.env.MONGO_URI);
        log('Connected to DB.');

        // 1. Dump ALL Employers
        const employers = await User.find({ role: 'Employer' });
        log(`Found ${employers.length} Employers.`);

        for (const emp of employers) {
            log(`\nEMPLOYER: ${emp.fullname || emp.name} (ID: ${emp._id})`);

            // Jobs
            const jobs = await Job.find({ postedBy: emp._id });
            log(`  -> Posted ${jobs.length} Jobs.`);

            if (jobs.length > 0) {
                const jobIds = jobs.map(j => j._id);
                // log(`     Job IDs: ${jobIds.join(', ')}`);

                // Applications
                const apps = await Application.find({ job: { $in: jobIds } });
                log(`  -> Has ${apps.length} Applications.`);

                apps.forEach(a => {
                    log(`     App ID: ${a._id} | Job: ${a.job} | Applicant: ${a.applicant}`);
                });
            }
        }

        // 2. Dump Orphaned Applications?
        const allApps = await Application.find({});
        log(`\nTOTAL SYSTEM APPLICATIONS: ${allApps.length}`);

        // Check if any match the known job IDs roughly
        // ... (omitted for brevity)

    } catch (error) {
        log(`ERROR: ${error.message}`);
    } finally {
        await mongoose.disconnect();
        log('--- DIAGNOSTICS END ---');
    }
};

diagnose();
