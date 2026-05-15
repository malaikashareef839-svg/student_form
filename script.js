const students = [];
const form = document.getElementById('registrationForm');
const submittedData = document.getElementById('submittedData');

function setError(id, message) {
  document.getElementById(id + 'Error').textContent = message;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

function getHobbies() {
  return [...document.querySelectorAll('input[name="hobbies"]:checked')].map(cb => cb.value);
}

function validateForm() {
  clearErrors();
  let valid = true;

  const fullName = fullNameEl.value.trim();
  const email = emailEl.value.trim();
  const password = passwordEl.value;
  const confirmPassword = confirmPasswordEl.value;
  const phone = phoneEl.value.trim();
  const gender = genderEl.value;
  const course = courseEl.value;
  const hobbies = getHobbies();
  const message = messageEl.value.trim();

  if (fullName.length < 3) { setError('fullName', 'Enter at least 3 characters'); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('email', 'Enter a valid email'); valid = false; }
  if (password.length < 6) { setError('password', 'Password must be at least 6 characters'); valid = false; }
  if (confirmPassword !== password) { setError('confirmPassword', 'Passwords do not match'); valid = false; }
  if (!/^\d{10,15}$/.test(phone)) { setError('phone', 'Enter 10 to 15 digits'); valid = false; }
  if (!gender) { setError('gender', 'Please select gender'); valid = false; }
  if (!course) { setError('course', 'Please select a course'); valid = false; }
  if (hobbies.length === 0) { setError('hobbies', 'Select at least one hobby'); valid = false; }
  if (message.length < 10) { setError('message', 'Write at least 10 characters'); valid = false; }

  return valid;
}

function renderStudents() {
  submittedData.innerHTML = '';
  students.forEach((student, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>Student #${index + 1}</h3>
      <p><strong>Name:</strong> ${student.fullName}</p>
      <p><strong>Email:</strong> ${student.email}</p>
      <p><strong>Phone:</strong> ${student.phone}</p>
      <p><strong>Gender:</strong> ${student.gender}</p>
      <p><strong>Course:</strong> ${student.course}</p>
      <p><strong>Hobbies:</strong> ${student.hobbies.join(', ')}</p>
      <p><strong>About:</strong> ${student.message}</p>
    `;
    submittedData.appendChild(card);
  });
}

const fullNameEl = document.getElementById('fullName');
const emailEl = document.getElementById('email');
const passwordEl = document.getElementById('password');
const confirmPasswordEl = document.getElementById('confirmPassword');
const phoneEl = document.getElementById('phone');
const genderEl = document.getElementById('gender');
const courseEl = document.getElementById('course');
const messageEl = document.getElementById('message');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  if (!validateForm()) return;

  students.push({
    fullName: fullNameEl.value.trim(),
    email: emailEl.value.trim(),
    phone: phoneEl.value.trim(),
    gender: genderEl.value,
    course: courseEl.value,
    hobbies: getHobbies(),
    message: messageEl.value.trim()
  });

  renderStudents();
  form.reset();
  clearErrors();
});
