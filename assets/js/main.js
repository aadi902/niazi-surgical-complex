// Niazi Surgical Complex Main JS Script

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------
    // Navbar Scroll effect (Adds styling on scroll)
    // ----------------------------------------------------------------
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-md');
                navbar.style.padding = '8px 0';
            } else {
                navbar.classList.remove('shadow-md');
                navbar.style.padding = '15px 0';
            }
        });
    }

    // ----------------------------------------------------------------
    // Stats Counter Animation (Fires when section is visible)
    // ----------------------------------------------------------------
    const statsSection = document.getElementById('stats-section');
    const statsNumbers = document.querySelectorAll('.stats-number');
    let animated = false;

    const animateCounters = () => {
        statsNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds animation
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;
            
            const timer = setInterval(() => {
                current += Math.ceil(target / 100);
                if (current >= target) {
                    num.textContent = target + (num.getAttribute('data-suffix') || '');
                    clearInterval(timer);
                } else {
                    num.textContent = current + (num.getAttribute('data-suffix') || '');
                }
            }, Math.max(stepTime, 10));
        });
    };

    if (statsSection && statsNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                }
            });
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }

    // ----------------------------------------------------------------
    // Doctor Directory Filtering & Search
    // ----------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const doctorCards = document.querySelectorAll('.doctor-card-item');
    const doctorSearch = document.getElementById('doctor-search');

    const filterDoctors = () => {
        const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
        const searchQuery = doctorSearch?.value.toLowerCase().trim() || '';

        doctorCards.forEach(card => {
            const specialty = card.getAttribute('data-specialty') || '';
            const doctorName = card.querySelector('.doctor-name')?.textContent.toLowerCase() || '';
            const doctorDept = card.querySelector('.doctor-specialty')?.textContent.toLowerCase() || '';

            const matchesCategory = (activeFilter === 'all' || specialty === activeFilter);
            const matchesSearch = (doctorName.includes(searchQuery) || doctorDept.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                card.classList.add('animate__animated', 'animate__fadeIn');
            } else {
                card.style.display = 'none';
            }
        });
    };

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                filterDoctors();
            });
        });
    }

    if (doctorSearch) {
        doctorSearch.addEventListener('input', filterDoctors);
    }

    // ----------------------------------------------------------------
    // Interactive Appointment Booking Wizard
    // ----------------------------------------------------------------
    const wizardForm = document.getElementById('appointment-wizard-form');
    const stepContents = document.querySelectorAll('.wizard-step-content');
    const stepItems = document.querySelectorAll('.step-item');
    const progressBar = document.querySelector('.wizard-progress-bar');
    const nextBtn = document.getElementById('wizard-next-btn');
    const prevBtn = document.getElementById('wizard-prev-btn');
    const submitBtn = document.getElementById('wizard-submit-btn');

    let currentStep = 0;

    const updateWizard = () => {
        // Toggle step content
        stepContents.forEach((content, index) => {
            if (index === currentStep) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });

        // Update step UI indicators
        stepItems.forEach((item, index) => {
            if (index < currentStep) {
                item.classList.add('completed');
                item.classList.remove('active');
            } else if (index === currentStep) {
                item.classList.add('active');
                item.classList.remove('completed');
            } else {
                item.classList.remove('active', 'completed');
            }
        });

        // Progress bar width
        const progressPercentage = (currentStep / (stepItems.length - 1)) * 100;
        if (progressBar) {
            progressBar.style.width = `${progressPercentage}%`;
        }

        // Show/Hide buttons
        if (currentStep === 0) {
            if (prevBtn) prevBtn.style.display = 'none';
        } else {
            if (prevBtn) prevBtn.style.display = 'inline-block';
        }

        if (currentStep === stepItems.length - 1) {
            if (nextBtn) nextBtn.style.display = 'none';
            if (submitBtn) submitBtn.style.display = 'inline-block';
            populateSummary();
        } else {
            if (nextBtn) nextBtn.style.display = 'inline-block';
            if (submitBtn) submitBtn.style.display = 'none';
        }
    };

    const validateStep = (step) => {
        let isValid = true;
        const currentContent = stepContents[step];
        const requiredInputs = currentContent.querySelectorAll('[required]');

        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('is-invalid');
                
                // Add real-time removal of invalid class
                input.addEventListener('input', function removeInvalid() {
                    if (this.value.trim()) {
                        this.classList.remove('is-invalid');
                        this.removeEventListener('input', removeInvalid);
                    }
                });
            } else {
                input.classList.remove('is-invalid');
            }
        });

        return isValid;
    };

    const populateSummary = () => {
        const dept = document.getElementById('booking-department')?.value || '';
        const doc = document.getElementById('booking-doctor')?.value || '';
        const date = document.getElementById('booking-date')?.value || '';
        const time = document.getElementById('booking-time')?.value || '';
        const name = document.getElementById('patient-name')?.value || '';
        const phone = document.getElementById('patient-phone')?.value || '';
        const email = document.getElementById('patient-email')?.value || 'Not provided';
        const notes = document.getElementById('patient-notes')?.value || 'None';

        const summaryHTML = `
            <div class="row g-3">
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">DEPARTMENT</p>
                    <h6 class="text-primary-dark">${dept}</h6>
                </div>
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">SURGEON / SPECIALIST</p>
                    <h6 class="text-primary-dark">${doc}</h6>
                </div>
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">APPOINTMENT DATE</p>
                    <h6 class="text-primary-dark">${date}</h6>
                </div>
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">PREFERRED TIME</p>
                    <h6 class="text-primary-dark">${time}</h6>
                </div>
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">PATIENT NAME</p>
                    <h6 class="text-primary-dark">${name}</h6>
                </div>
                <div class="col-md-6">
                    <p class="mb-1 text-muted small">CONTACT PHONE</p>
                    <h6 class="text-primary-dark">${phone}</h6>
                </div>
                <div class="col-12">
                    <p class="mb-1 text-muted small">PATIENT EMAIL</p>
                    <h6 class="text-primary-dark">${email}</h6>
                </div>
                <div class="col-12">
                    <p class="mb-1 text-muted small">ADDITIONAL NOTES</p>
                    <p class="bg-light p-3 rounded text-dark fs-6">${notes}</p>
                </div>
            </div>
        `;

        const summaryContainer = document.getElementById('booking-summary-box');
        if (summaryContainer) {
            summaryContainer.innerHTML = summaryHTML;
        }
    };

    if (wizardForm) {
        // Setup Doctors based on selected Department
        const deptSelect = document.getElementById('booking-department');
        const docSelect = document.getElementById('booking-doctor');

        const doctorsList = {
            "General Surgery": ["Dr. Niazi (Senior Consultant)", "Dr. Kamran Malik (Assoc. Surgeon)"],
            "Laparoscopic Surgery": ["Dr. Niazi (Senior Consultant)", "Dr. Farooq Khan (Consultant)"],
            "Urology": ["Dr. M. Anwar (Senior Urologist)", "Dr. Zainab Niazi (Consultant)"],
            "Orthopedic Surgery": ["Dr. Tariq Mahmood (Spine Surgeon)", "Dr. Adnan Niazi (Trauma Specialist)"],
            "Gynecology": ["Dr. Aisha Niazi (Obstetrician & Gynae)", "Dr. Samina Jamil (Consultant)"]
        };

        if (deptSelect && docSelect) {
            deptSelect.addEventListener('change', () => {
                const selectedDept = deptSelect.value;
                docSelect.innerHTML = '<option value="" selected disabled>Select Doctor</option>';
                
                if (doctorsList[selectedDept]) {
                    doctorsList[selectedDept].forEach(doc => {
                        const option = document.createElement('option');
                        option.value = doc;
                        option.textContent = doc;
                        docSelect.appendChild(option);
                    });
                }
            });
        }

        // Navigation actions
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (validateStep(currentStep)) {
                    currentStep++;
                    updateWizard();
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentStep--;
                updateWizard();
            });
        }

        // Submit action
        wizardForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Trigger beautiful feedback alert
            const patientName = document.getElementById('patient-name')?.value || 'Valued Patient';
            const bookingDate = document.getElementById('booking-date')?.value || '';
            const bookingTime = document.getElementById('booking-time')?.value || '';
            
            const successModalHTML = `
                <div class="modal fade" id="bookingSuccessModal" tabindex="-1" aria-hidden="true">
                    <div class="modal-dialog modal-dialog-centered">
                        <div class="modal-content text-center p-4 border-0 shadow-lg" style="border-radius: 16px;">
                            <div class="modal-body">
                                <div class="mb-4 text-success">
                                    <i class="bi bi-check-circle-fill" style="font-size: 5rem;"></i>
                                </div>
                                <h3 class="mb-3 font-heading text-primary-dark">Appointment Confirmed!</h3>
                                <p class="text-muted mb-4">Dear <strong>${patientName}</strong>, your appointment booking request at Niazi Surgical Complex has been received and confirmed for <strong>${bookingDate}</strong> at <strong>${bookingTime}</strong>.</p>
                                <button type="button" class="btn btn-premium-teal w-100" data-bs-dismiss="modal" id="btn-close-wizard">Back to Home</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Append modal to body
            const wrapper = document.createElement('div');
            wrapper.innerHTML = successModalHTML;
            document.body.appendChild(wrapper);

            const modalElement = document.getElementById('bookingSuccessModal');
            const bsModal = new bootstrap.Modal(modalElement);
            bsModal.show();

            // Clear form and reset wizard on modal dismiss
            modalElement.addEventListener('hidden.bs.modal', () => {
                wizardForm.reset();
                currentStep = 0;
                updateWizard();
                document.body.removeChild(wrapper);
                // Redirect to homepage after booking
                window.location.href = 'index.html';
            });
        });

        // Initialize state
        updateWizard();
    }

    // ----------------------------------------------------------------
    // Inquiry Form Validation (Contact Page)
    // ----------------------------------------------------------------
    const contactForm = document.getElementById('contact-inquiry-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const required = contactForm.querySelectorAll('[required]');
            required.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });

            if (isValid) {
                const name = document.getElementById('contact-name')?.value || 'there';
                alert(`Thank you ${name}! Your inquiry has been submitted. We will get back to you shortly.`);
                contactForm.reset();
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", function () {
  const backToTopBtn = document.getElementById("scroll");

  // Show or hide the button based on scroll position
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTopBtn.classList.remove("d-none");
    } else {
      backToTopBtn.classList.add("d-none");
    }
  });

  // Smooth scroll to top on click
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});