/* =========================================================
   1) Decorative timeline bar (just visual, not a form)
========================================================= */
(function buildTimeline(){
  const bar = document.getElementById('timelineBar');
  for(let i=0;i<60;i++){
    const el = document.createElement('div');
    el.className = (i % 8 === 0) ? 'marker' : 'frame';
    bar.appendChild(el);
  }
})();

/* =========================================================
   2) In-memory "database" that stands in for the Google Sheet.
      In the real project this data is sent to Google Apps
      Script / a backend API, which appends a row to a
      Google Sheet or Excel file. See the commented function
      sendToGoogleSheet() below for how that call looks.
========================================================= */
const submittedEmails = [];
const submittedContacts = [];

/*
  --- Real integration sample (Google Apps Script Web App) ---
  Steps for the actual project:
  1. Open Google Sheet -> Extensions -> Apps Script.
  2. Write a doPost(e) function that reads e.parameter and
     appends a new row using SpreadsheetApp.
  3. Deploy the script as a Web App and copy its URL.
  4. From this page, POST form data to that URL using fetch().

  async function sendToGoogleSheet(url, data){
    await fetch(url, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" }
    });
  }
*/

/* =========================================================
   3) Email subscribe form — validation + fake submit
========================================================= */
const emailForm = document.getElementById('emailForm');
const emailMsg  = document.getElementById('emailMsg');

emailForm.addEventListener('submit', function(e){
  e.preventDefault(); // stop normal page reload
  const emailInput = document.getElementById('subEmail');
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!emailPattern.test(value)){
    emailMsg.textContent = "Please enter a valid email address.";
    emailMsg.className = "form-msg err";
    return;
  }

  submittedEmails.push({ email: value, time: new Date().toISOString() });
  // sendToGoogleSheet(SHEET_URL, { email: value });  <-- real project line

  emailMsg.textContent = "Subscribed! Thanks for joining.";
  emailMsg.className = "form-msg ok";
  emailForm.reset();
});

/* =========================================================
   4) Contact Us form — full validation for name, email,
      phone and message
========================================================= */
const contactForm = document.getElementById('contactForm');
const contactMsg   = document.getElementById('contactMsg');

function setFieldError(id, text){
  document.getElementById('err-' + id).textContent = text;
}

contactForm.addEventListener('submit', function(e){
  e.preventDefault();

  const name  = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const msg   = document.getElementById('cMsg').value.trim();

  let valid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9]{10}$/;

  setFieldError('cName',''); setFieldError('cEmail',''); setFieldError('cPhone',''); setFieldError('cMsg','');

  if(name.length < 2){ setFieldError('cName','Please enter your full name.'); valid = false; }
  if(!emailPattern.test(email)){ setFieldError('cEmail','Please enter a valid email.'); valid = false; }
  if(!phonePattern.test(phone)){ setFieldError('cPhone','Enter a 10 digit phone number.'); valid = false; }
  if(msg.length < 5){ setFieldError('cMsg','Message is too short.'); valid = false; }

  if(!valid){
    contactMsg.textContent = "Please fix the errors above.";
    contactMsg.className = "form-msg err";
    return;
  }

  submittedContacts.push({ name, email, phone, message: msg, time: new Date().toISOString() });
  // sendToGoogleSheet(SHEET_URL, { name, email, phone, message: msg }); <-- real project line

  contactMsg.textContent = "Message sent! We'll get back to you soon.";
  contactMsg.className = "form-msg ok";
  contactForm.reset();
});
