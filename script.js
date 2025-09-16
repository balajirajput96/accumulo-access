document.addEventListener('DOMContentLoaded', () => {
    const lessons = [
        { id: 1, title: "Introduction to AI Agents" },
        { id: 2, title: "Core Components of an Agent" },
        { id: 3, title: "Understanding Semantic Kernel" },
        { id: 4, title: "Design Pattern: Tool Use" },
        { id: 5, title: "Building with Azure AI Service" },
        { id: 6, title: "Memory and Context Engineering" },
        { id: 7, title: "Design Pattern: Planning" },
        { id: 8, title: "Introduction to AutoGen" },
        { id: 9, title: "Design Pattern: Multi-Agent Collaboration" },
        { id: 10, title: "Advanced Prompting Techniques" },
        { id: 11, title: "Design Pattern: Agentic RAG" },
        { id: 12, title: "Evaluation Frameworks for Agents" },
        { id: 13, title: "Design Pattern: Metacognition" },
        { id: 14, title: "Security for AI Agents" },
        { id: 15, title: "Enterprise Deployment Strategies" },
        { id: 16, title: "Monitoring and Observability" },
        { id: 17, title: "Specialized Agents: Computer Use" },
        { id: 18, title: "The Future of AI Agents" }
    ];

    const lessonList = document.getElementById('lesson-list');
    const searchInput = document.getElementById('lesson-search');
    let completedLessons = JSON.parse(localStorage.getItem('completedLessons')) || [];

    const renderLessons = (filteredLessons) => {
        lessonList.innerHTML = '';
        const lessonsToRender = filteredLessons || lessons;
        lessonsToRender.forEach(lesson => {
            const isCompleted = completedLessons.includes(lesson.id);
            const li = document.createElement('li');
            li.className = `lesson-item ${isCompleted ? 'completed' : ''}`;
            li.dataset.id = lesson.id;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = isCompleted;
            checkbox.addEventListener('change', () => toggleLessonCompletion(lesson.id, li));

            const label = document.createElement('label');
            label.textContent = lesson.title;

            li.appendChild(checkbox);
            li.appendChild(label);
            lessonList.appendChild(li);
        });
    };

    const toggleLessonCompletion = (lessonId, listItem) => {
        const index = completedLessons.indexOf(lessonId);
        if (index > -1) {
            completedLessons.splice(index, 1);
        } else {
            completedLessons.push(lessonId);
        }
        localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
        listItem.classList.toggle('completed');
    };

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = lessons.filter(lesson => lesson.title.toLowerCase().includes(searchTerm));
        renderLessons(filtered);
    });

    // Initial render
    renderLessons();

    // Market Growth Chart
    const ctx = document.getElementById('market-growth-chart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['2024', '2034'],
            datasets: [{
                label: 'AI Agents Market Size (in Billion USD)',
                data: [5.43, 236.03],
                backgroundColor: [
                    'rgba(0, 120, 212, 0.6)',
                    'rgba(0, 90, 158, 0.8)'
                ],
                borderColor: [
                    'rgba(0, 120, 212, 1)',
                    'rgba(0, 90, 158, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Billion USD'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Projected AI Agents Market Growth'
                }
            }
        }
    });
});
