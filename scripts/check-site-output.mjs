import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const root='dist';
const routes=['index.html','about/index.html','services/index.html','services/software-development/index.html','services/data-solutions/index.html','work/index.html','insights/index.html','contact/index.html','privacy/index.html','404.html','robots.txt','sitemap.xml'];
for(const route of routes){await access(join(root,route));}
const home=await readFile(join(root,'index.html'),'utf8');
for(const phrase of ['Build what moves your business','Software Development','Data Solutions','Discuss a project'])if(!home.includes(phrase))throw new Error('Home output is missing expected content: '+phrase);
const contact=await readFile(join(root,'contact/index.html'),'utf8');
if(!contact.includes('contact-form')||!contact.includes('Project enquiry'))throw new Error('Contact page output is incomplete.');
console.log(`Verified ${routes.length} static output files and key page content.`);