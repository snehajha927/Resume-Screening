document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('i');
        if (body.classList.contains('light-mode')) {
            icon.classList.replace('fa-moon', 'fa-sun');
            // Update charts for light mode
            updateChartColors('#0f172a');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
            // Update charts for dark mode
            updateChartColors('#f8fafc');
        }
    });

    // --- 2. Typewriter Effect in Hero ---
    const words = ["Data Scientists", "Web Developers", "AI Engineers", "UI/UX Designers"];
    let i = 0;
    let timer;

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                document.getElementById('typewriter').innerHTML += word.shift();
            } else {
                setTimeout(deletingEffect, 2000);
                return false;
            }
            timer = setTimeout(loopTyping, 100);
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                document.getElementById('typewriter').innerHTML = word.join("");
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0;
                }
                typingEffect();
                return false;
            }
            timer = setTimeout(loopDeleting, 50);
        };
        loopDeleting();
    }
    typingEffect();

    // --- 3. Drag and Drop File Upload ---
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileDisplay = document.getElementById('file-display');
    const fileNameDisplay = document.getElementById('file-name');
    const removeFileBtn = document.getElementById('remove-file');
    const analyzeBtn = document.getElementById('analyze-btn');

    // Prevent default behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Highlight drop zone
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
    });

    // Handle dropped files
    dropZone.addEventListener('drop', (e) => {
        let dt = e.dataTransfer;
        let files = dt.files;
        handleFiles(files);
    });

    // Handle clicked files
    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            const validTypes = ['.pdf', '.docx', '.txt'];
            const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
            
            if (validTypes.includes(fileExt)) {
                fileNameDisplay.textContent = file.name;
                dropZone.classList.add('hidden');
                fileDisplay.classList.remove('hidden');
                analyzeBtn.classList.remove('hidden');
                showToast("File uploaded successfully");
            } else {
                showToast("Invalid file type. Please upload PDF, DOCX, or TXT.");
            }
        }
    }

    removeFileBtn.addEventListener('click', () => {
        fileInput.value = '';
        dropZone.classList.remove('hidden');
        fileDisplay.classList.add('hidden');
        analyzeBtn.classList.add('hidden');
    });

    // --- 4. Fake AI Prediction Engine & Simulation ---
    const sections = {
        upload: document.getElementById('upload-section'),
        processing: document.getElementById('processing-section'),
        dashboard: document.getElementById('dashboard')
    };

    const categories = [
        "Data Science", "Web Development", "AI/ML Engineer", 
        "UI/UX Designer", "Cyber Security", "Blockchain Developer"
    ];

    const techSkills = ["Python", "React", "Node.js", "TensorFlow", "Figma", "SQL", "AWS", "Docker", "Java", "Solidity"];

    analyzeBtn.addEventListener('click', async () => {
        // Hide Upload, Show Processing
        sections.upload.classList.add('hidden');
        sections.processing.classList.remove('hidden');
        
        // Run Simulation
        await runProcessingSimulation();
        
        // Generate Fake Data
        const fakeData = generateFakeResults();
        
        // Populate Dashboard
        populateDashboard(fakeData);
        
        // Hide Processing, Show Dashboard
        sections.processing.classList.add('hidden');
        sections.dashboard.classList.remove('hidden');
        
        // Scroll to dashboard
        sections.dashboard.scrollIntoView({ behavior: 'smooth' });
        showToast("Analysis Complete!");
    });

    // Helper sleep function
    const delay = ms => new Promise(res => setTimeout(res, ms));

    async function runProcessingSimulation() {
        const steps = [
            document.getElementById('step-1'),
            document.getElementById('step-2'),
            document.getElementById('step-3'),
            document.getElementById('step-4')
        ];
        const progressBar = document.getElementById('processing-progress');

        for (let j = 0; j < steps.length; j++) {
            steps[j].classList.remove('pending');
            
            // Update progress bar
            progressBar.style.width = `${((j + 1) / steps.length) * 100}%`;
            
            // Wait to simulate processing time
            await delay(1200); 
            
            steps[j].classList.add('done');
            
            // Remove spinner element visually
            const spinner = steps[j].querySelector('.spinner');
            spinner.style.border = 'none';
        }
        await delay(500); // final buffer
    }

    function generateFakeResults() {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const confidence = Math.floor(Math.random() * 15) + 80; // 80-95%
        const score = Math.floor(Math.random() * 20) + 75; // 75-95%
        
        // Pick 4-6 random skills
        let shuffled = techSkills.sort(() => 0.5 - Math.random());
        let selectedSkills = shuffled.slice(0, Math.floor(Math.random() * 3) + 4);
        
        // Fake confidence distribution for the bar chart
        let confidences = categories.map(cat => {
            if(cat === category) return confidence;
            return Math.floor(Math.random() * 30) + 10; // low scores for others
        });

        // Fake raw text snippet
        const textSnippet = `CANDIDATE PROFILE EXTRACTION...
=================================
NAME: [REDACTED]
EMAIL: [REDACTED]

EXPERIENCE:
- Developed scalable web applications using ${selectedSkills[0]} and ${selectedSkills[1]}.
- Led a team of 4 to optimize database queries.
- Deployed microservices using modern architecture.

EDUCATION:
B.S. Computer Science - University of Technology
...
TF-IDF Vector Mapping Complete.
Passing to Neural Classifier...`;

        return { category, confidence, score, selectedSkills, confidences, textSnippet };
    }

    function populateDashboard(data) {
        document.getElementById('res-category').textContent = data.category;
        document.getElementById('res-score').textContent = `${data.score}%`;
        document.getElementById('res-confidence').textContent = `${data.confidence}%`;
        document.getElementById('text-preview').textContent = data.textSnippet;

        // Populate skills tags
        const tagsContainer = document.getElementById('skills-tags');
        tagsContainer.innerHTML = '';
        data.selectedSkills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill;
            tagsContainer.appendChild(span);
        });

        // Init Charts
        initCharts(data);
    }

    // --- 5. Chart.js Implementations ---
    let skillsChartInstance = null;
    let confidenceChartInstance = null;
    let currentTextColor = '#f8fafc'; // Default dark mode text

    function initCharts(data) {
        const ctxSkills = document.getElementById('skillsChart').getContext('2d');
        const ctxConf = document.getElementById('confidenceChart').getContext('2d');

        // Destroy previous instances if they exist
        if (skillsChartInstance) skillsChartInstance.destroy();
        if (confidenceChartInstance) confidenceChartInstance.destroy();

        // Doughnut Chart (Skills)
        skillsChartInstance = new Chart(ctxSkills, {
            type: 'doughnut',
            data: {
                labels: data.selectedSkills,
                datasets: [{
                    data: data.selectedSkills.map(() => Math.floor(Math.random() * 40) + 60), // Random proficiency
                    backgroundColor: [
                        '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: currentTextColor }
                    }
                }
            }
        });

        // Bar Chart (Confidence Distribution)
        confidenceChartInstance = new Chart(ctxConf, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'Model Confidence (%)',
                    data: data.confidences,
                    backgroundColor: 'rgba(59, 130, 246, 0.5)',
                    borderColor: '#3b82f6',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: currentTextColor }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: currentTextColor }
                    }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }

    // Helper to update chart colors when theme toggles
    function updateChartColors(color) {
        currentTextColor = color;
        if (skillsChartInstance && confidenceChartInstance) {
            skillsChartInstance.options.plugins.legend.labels.color = color;
            skillsChartInstance.update();

            confidenceChartInstance.options.scales.x.ticks.color = color;
            confidenceChartInstance.options.scales.y.ticks.color = color;
            confidenceChartInstance.update();
        }
    }

    // --- 6. Toast Notifications ---
    function showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
});