const fs = require('fs');

const profiles = JSON.parse(fs.readFileSync('profiles.json', 'utf-8'));

const emails = profiles.map(profile => {
  const name = profile.name;
  const skills = profile.skills.slice(0, 2).join(", ");
  const title = profile.current_title;
  const summary = profile.summary;

  const email = `
Subject: Take Your Digital Marketing Skills to the Next Level, ${name}

Hi ${name},

I’ve been reviewing your background and am really impressed by your expertise in ${skills} and your experience as a ${title}. Your track record of ${summary} shows a strong foundation in digital marketing, and I think there’s a huge opportunity to turn that expertise into measurable results.

Our Digital Marketing Mastery Course is designed to help professionals like you:
- Amplify revenue growth by applying advanced digital strategies directly to your campaigns.
- Attract and retain clients through proven marketing frameworks and real-world case studies.
- Earn a recognized certification that validates your expertise and boosts your professional credibility.

Imagine taking your skills in ${skills} and turning them into campaigns that consistently deliver results—and having the credential to showcase your mastery to clients or your organization.

I’d love to invite you to [register for the course] or [schedule a quick call] to discuss how it can specifically help you achieve your goals. Spots are limited, so securing your place soon is the best way to maximize the impact.

Looking forward to helping you take the next step in your digital marketing journey,

Best regards,
[Your Name]
[Your Company]
[Your Contact Info]
`;

  return { name, email };
});

// Save emails to a JSON file
fs.writeFileSync('emails.json', JSON.stringify(emails, null, 2));
console.log("Personalized emails saved to emails.json");
