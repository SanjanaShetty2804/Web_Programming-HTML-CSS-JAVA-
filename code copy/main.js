
        // ============================================
        // GLOBAL STATE
        // ============================================
        let currentPage = 'home';
        let currentLayer = 1;
        let chatState = {
            emotion: null,
            situation: null,
            duration: null,
            thoughts: null,
            cognitiveResponse: null
        };
        let journalMood = null;
        let moodChart = null;

        // ============================================
        // PAGE NAVIGATION
        // ============================================
        function showPage(pageName) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            const targetPage = document.getElementById(`page-${pageName}`);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Update navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.page === pageName) {
                    link.classList.add('active');
                }
            });
            
            currentPage = pageName;
            
            // Initialize page-specific content
            if (pageName === 'journal') {
                loadJournalEntries();
            } else if (pageName === 'mood') {
                initMoodChart();
            } else if (pageName === 'community') {
                loadCommunityPosts();
            } else if (pageName === 'chat') {
                initChat();
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobileNav');
            mobileNav.classList.toggle('hidden');
        }

        // ============================================
        // CHAT SYSTEM - 5 LAYER
        // ============================================
        function initChat() {
            if (currentLayer === 1) {
                addBotMessage("Welcome to Sahaara. I'm here to walk alongside you through whatever you're experiencing. Let's take this one step at a time.");
            }
        }

        function selectEmotion(emotion) {
            chatState.emotion = emotion;
            
            // Update UI
            document.querySelectorAll('.emotion-pill').forEach(pill => {
                pill.classList.remove('selected');
            });
            event.target.classList.add('selected');
            
            // Add user message
            addUserMessage(`I'm feeling ${emotion}.`);
            
            // Bot response
            setTimeout(() => {
                const responses = {
                    'overwhelmed': "I hear you. Feeling overwhelmed can be really heavy. Let's explore this together.",
                    'anxious': "Anxiety can feel like a lot. Thank you for sharing that with me.",
                    'angry': "Anger is a valid emotion. It often signals that something important to us has been affected.",
                    'sad': "I'm sorry you're feeling sad. Your feelings matter, and it's okay to sit with them.",
                    'numb': "Numbness can be our mind's way of protecting us. Let's gently explore what might be underneath.",
                    'okay': "I'm glad you're doing okay. Is there something on your mind you'd like to explore?"
                };
                addBotMessage(responses[emotion] || "Thank you for sharing. Let's explore this together.");
                
                // Move to layer 2
                setTimeout(() => {
                    goToLayer(2);
                }, 1000);
            }, 500);
        }

        function selectSituation(situation) {
            chatState.situation = situation;
            
            document.querySelectorAll('.situation-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            event.target.classList.add('selected');
            
            checkLayer2Complete();
        }

        function selectDuration(duration) {
            chatState.duration = duration;
            
            document.querySelectorAll('.duration-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            event.target.classList.add('selected');
            
            checkLayer2Complete();
        }

        function checkLayer2Complete() {
            if (chatState.situation && chatState.duration) {
                setTimeout(() => {
                    addUserMessage(`This is related to ${chatState.situation} and has been ${chatState.duration === 'short' ? 'recent' : 'ongoing'}.`);
                    
                    setTimeout(() => {
                        addBotMessage(`Thank you for sharing that context. ${chatState.duration === 'long' ? 'Dealing with something ongoing can be especially draining. ' : ''}Let's dive deeper into your thoughts.`);
                        setTimeout(() => {
                            goToLayer(3);
                        }, 1000);
                    }, 500);
                }, 300);
            }
        }

        function analyzeThoughts() {
            const thoughts = document.getElementById('thoughtsInput').value.trim();
            
            if (!thoughts) {
                alert('Please share your thoughts before continuing.');
                return;
            }
            
            chatState.thoughts = thoughts;
            addUserMessage(thoughts);
            
            // Check for crisis keywords
            const crisisKeywords = ['die', 'suicide', 'kill myself', 'self harm', 'end my life', 'want to die'];
            const hasCrisis = crisisKeywords.some(keyword => thoughts.toLowerCase().includes(keyword));
            
            if (hasCrisis) {
                showEmergencyPanel();
                return;
            }
            
            // Cognitive distortion detection
            const distortionWords = ['always', 'never', 'ruined', 'everyone', 'nothing', 'nobody', 'everything', 'hate myself', 'worthless'];
            const foundDistortions = distortionWords.filter(word => thoughts.toLowerCase().includes(word));
            
            setTimeout(() => {
                if (foundDistortions.length > 0) {
                    addBotMessage("I hear the weight in your words. Phrases like 'always' and 'never' can sometimes make situations feel more absolute than they might be. It sounds very heavy. Could there be another way to look at this?");
                } else {
                    addBotMessage("Thank you for trusting me with your thoughts. It takes courage to express what's on your mind. Let's now focus on finding some calm.");
                }
                
                setTimeout(() => {
                    goToLayer(4);
                }, 1500);
            }, 500);
        }

        // Layer 4 - Emotional Regulation Tools
        let breathingInterval = null;

        function showRegulationTool(tool) {
            document.querySelectorAll('.regulation-tool').forEach(t => t.classList.add('hidden'));
            document.querySelectorAll('.regulation-tab').forEach(t => {
                t.style.background = 'var(--bg-warm)';
                t.style.color = 'var(--text-muted)';
            });
            
            document.getElementById(`${tool}Tool`).classList.remove('hidden');
            event.target.style.background = 'var(--saffron-muted)';
            event.target.style.color = 'white';
        }

        function startBreathing() {
            const circle = document.getElementById('breathingCircle');
            const text = document.getElementById('breathingText');
            const btn = event.target;
            
            btn.disabled = true;
            btn.textContent = 'Breathing...';
            
            let cycles = 0;
            const maxCycles = 3;
            
            function runBreathingCycle() {
                if (cycles >= maxCycles) {
                    text.textContent = 'Done';
                    btn.disabled = false;
                    btn.textContent = 'Start Again';
                    circle.classList.remove('inhale');
                    return;
                }
                
                // Inhale - 4 seconds
                text.textContent = 'Inhale';
                circle.classList.add('inhale');
                
                setTimeout(() => {
                    // Hold - 7 seconds
                    text.textContent = 'Hold';
                    
                    setTimeout(() => {
                        // Exhale - 8 seconds
                        text.textContent = 'Exhale';
                        circle.classList.remove('inhale');
                        
                        setTimeout(() => {
                            cycles++;
                            runBreathingCycle();
                        }, 8000);
                    }, 7000);
                }, 4000);
            }
            
            runBreathingCycle();
        }

        function toggleGrounding(element) {
            element.classList.toggle('checked');
        }

        function completeGrounding() {
            addBotMessage("Grounding helps bring us back to the present moment. You're doing great.");
            setTimeout(() => goToLayer(5), 1000);
        }

        function completeCompassion() {
            addBotMessage("Remember, being kind to yourself is not weakness — it's wisdom.");
            setTimeout(() => goToLayer(5), 1000);
        }

        // Layer 5 - Reflection
        function saveReflection() {
            const reflection1 = document.getElementById('reflection1').value.trim();
            const reflection2 = document.getElementById('reflection2').value.trim();
            
            if (!reflection1 || !reflection2) {
                alert('Please answer both reflection questions.');
                return;
            }
            
            const reflection = {
                date: new Date().toISOString(),
                emotion: chatState.emotion,
                situation: chatState.situation,
                duration: chatState.duration,
                thoughts: chatState.thoughts,
                selfUnderstanding: reflection1,
                nextStep: reflection2
            };
            
            // Save to localStorage
            const reflections = JSON.parse(localStorage.getItem('chatReflections') || '[]');
            reflections.unshift(reflection);
            localStorage.setItem('chatReflections', JSON.stringify(reflections));
            
            addBotMessage("Your reflection has been saved. Remember, every step forward — no matter how small — is meaningful. You've shown courage by engaging with this process. Take care of yourself.");
            
            document.getElementById('reflection1').value = '';
            document.getElementById('reflection2').value = '';
        }

        function goToLayer(layer) {
            currentLayer = layer;
            
            // Update stepper
            for (let i = 1; i <= 5; i++) {
                const step = document.getElementById(`step${i}`);
                const line = document.getElementById(`line${i}`);
                
                step.classList.remove('active', 'completed');
                
                if (i < layer) {
                    step.classList.add('completed');
                    if (line) line.classList.add('completed');
                } else if (i === layer) {
                    step.classList.add('active');
                }
            }
            
            // Show layer content
            document.querySelectorAll('.layer-content').forEach(content => {
                content.classList.add('hidden');
            });
            document.getElementById(`layer${layer}Content`).classList.remove('hidden');
        }

        function resetChat() {
            currentLayer = 1;
            chatState = {
                emotion: null,
                situation: null,
                duration: null,
                thoughts: null
            };
            
            document.getElementById('chatMessages').innerHTML = '';
            document.querySelectorAll('.emotion-pill, .situation-btn, .duration-btn').forEach(btn => {
                btn.classList.remove('selected');
            });
            document.getElementById('thoughtsInput').value = '';
            document.getElementById('reflection1').value = '';
            document.getElementById('reflection2').value = '';
            
            // Reset stepper
            for (let i = 1; i <= 5; i++) {
                const step = document.getElementById(`step${i}`);
                const line = document.getElementById(`line${i}`);
                step.classList.remove('completed');
                if (line) line.classList.remove('completed');
            }
            
            goToLayer(1);
            initChat();
        }

        // Chat Message Helpers
        function addBotMessage(text) {
            const messagesDiv = document.getElementById('chatMessages');
            const msgDiv = document.createElement('div');
            msgDiv.className = 'chat-message bot';
            msgDiv.textContent = text;
            messagesDiv.appendChild(msgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }

        function addUserMessage(text) {
            const messagesDiv = document.getElementById('chatMessages');
            const msgDiv = document.createElement('div');
            msgDiv.className = 'chat-message user';
            msgDiv.textContent = text;
            messagesDiv.appendChild(msgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }

        // Emergency Panel
        function showEmergencyPanel() {
            document.getElementById('emergencyPanel').classList.remove('hidden');
        }

        function hideEmergencyPanel() {
            document.getElementById('emergencyPanel').classList.add('hidden');
        }

        // ============================================
        // JOURNAL SYSTEM
        // ============================================
        function selectJournalMood(mood) {
            journalMood = mood;
            document.querySelectorAll('#page-journal .mood-icon').forEach(icon => {
                icon.classList.remove('selected');
            });
            event.target.closest('.mood-icon').classList.add('selected');
        }

        function saveJournalEntry() {
            const text = document.getElementById('journalText').value.trim();
            
            if (!text) {
                alert('Please write something in your journal.');
                return;
            }
            
            if (!journalMood) {
                alert('Please select how you\'re feeling.');
                return;
            }
            
            const entry = {
                id: Date.now(),
                date: new Date().toISOString(),
                mood: journalMood,
                text: text
            };
            
            const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
            entries.unshift(entry);
            localStorage.setItem('journalEntries', JSON.stringify(entries));
            
            // Clear form
            document.getElementById('journalText').value = '';
            journalMood = null;
            document.querySelectorAll('#page-journal .mood-icon').forEach(icon => {
                icon.classList.remove('selected');
            });
            
            loadJournalEntries();
        }

        function clearJournalForm() {
            document.getElementById('journalText').value = '';
            journalMood = null;
            document.querySelectorAll('#page-journal .mood-icon').forEach(icon => {
                icon.classList.remove('selected');
            });
        }

        function loadJournalEntries() {
            const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
            const container = document.getElementById('journalEntries');
            
            if (entries.length === 0) {
                container.innerHTML = '<p class="text-center" style="color: var(--text-muted);">No journal entries yet. Start writing above.</p>';
                return;
            }
            
            const moodLabels = {
                'great': { label: 'Great', color: '#E8A87C' },
                'okay': { label: 'Okay', color: '#D4C4B5' },
                'meh': { label: 'Neutral', color: '#C9B8A8' },
                'low': { label: 'Low', color: '#8B4557' },
                'struggling': { label: 'Struggling', color: '#2C3E50' }
            };
            
            container.innerHTML = entries.map(entry => {
                const date = new Date(entry.date);
                const formattedDate = date.toLocaleDateString('en-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                const moodInfo = moodLabels[entry.mood] || { label: entry.mood, color: '#C9B8A8' };
                
                return `
                    <div class="journal-entry" onclick="toggleJournalEntry(this)">
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-sm" style="color: var(--text-muted);">${formattedDate}</span>
                            <span class="category-tag" style="background: ${moodInfo.color}20; color: ${moodInfo.color};">${moodInfo.label}</span>
                        </div>
                        <p style="color: var(--text-dark);">${entry.text.substring(0, 100)}${entry.text.length > 100 ? '...' : ''}</p>
                        <div class="content mt-3 pt-3" style="border-top: 1px solid var(--border-warm);">
                            <p style="color: var(--text-dark);">${entry.text}</p>
                            <button class="mt-3 text-sm" style="color: var(--maroon-soft);" onclick="event.stopPropagation(); deleteJournalEntry(${entry.id})">Let it go</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function toggleJournalEntry(element) {
            element.classList.toggle('expanded');
        }

        function deleteJournalEntry(id) {
            if (confirm('Are you sure you want to delete this entry? This action cannot be undone.')) {
                // Fade animation
                const entry = event.target.closest('.journal-entry');
                entry.style.opacity = '0';
                entry.style.transform = 'translateX(-20px)';
                entry.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    const entries = JSON.parse(localStorage.getItem('journalEntries') || '[]');
                    const filtered = entries.filter(e => e.id !== id);
                    localStorage.setItem('journalEntries', JSON.stringify(filtered));
                    loadJournalEntries();
                }, 300);
            }
        }

        // ============================================
        // MOOD TRACKER
        // ============================================
        function logDailyMood(score) {
            const today = new Date().toISOString().split('T')[0];
            const moods = JSON.parse(localStorage.getItem('dailyMoods') || '{}');
            
            // Only log once per day
            moods[today] = score;
            localStorage.setItem('dailyMoods', JSON.stringify(moods));
            
            // Visual feedback
            document.querySelectorAll('#page-mood .mood-icon').forEach(icon => {
                icon.classList.remove('selected');
            });
            event.target.closest('.mood-icon').classList.add('selected');
            
            // Update chart
            initMoodChart();
            
            alert('Mood logged for today!');
        }

        function initMoodChart() {
            const moods = JSON.parse(localStorage.getItem('dailyMoods') || '{}');
            const labels = [];
            const data = [];
            
            // Get last 14 days
            for (let i = 13; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                const displayDate = date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
                
                labels.push(displayDate);
                data.push(moods[dateStr] || null);
            }
            
            const ctx = document.getElementById('moodChart');
            
            if (moodChart) {
                moodChart.destroy();
            }
            
            moodChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Mood Score',
                        data: data,
                        borderColor: '#D4845F',
                        backgroundColor: 'rgba(212, 132, 95, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#D4845F',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        spanGaps: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#1A2A4A',
                            titleColor: '#fff',
                            bodyColor: '#fff',
                            padding: 12,
                            cornerRadius: 8
                        }
                    },
                    scales: {
                        y: {
                            min: 0,
                            max: 6,
                            ticks: {
                                stepSize: 1,
                                callback: function(value) {
                                    const labels = ['', 'Hard', 'Low', 'Okay', 'Good', 'Great'];
                                    return labels[value] || '';
                                },
                                color: '#5C5652'
                            },
                            grid: {
                                color: 'rgba(201, 184, 168, 0.3)'
                            }
                        },
                        x: {
                            ticks: {
                                color: '#5C5652'
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }

        // ============================================
        // COMMUNITY SYSTEM
        // ============================================
        function createPost() {
            const category = document.getElementById('postCategory').value;
            const content = document.getElementById('postContent').value.trim();
            
            if (!category) {
                alert('Please select a category.');
                return;
            }
            
            if (!content) {
                alert('Please write something to share.');
                return;
            }
            
            const post = {
                id: Date.now(),
                date: new Date().toISOString(),
                category: category,
                content: content,
                upvotes: 0,
                comments: []
            };
            
            const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
            posts.unshift(post);
            localStorage.setItem('communityPosts', JSON.stringify(posts));
            
            // Clear form
            document.getElementById('postCategory').value = '';
            document.getElementById('postContent').value = '';
            
            loadCommunityPosts();
        }

        function loadCommunityPosts() {
            const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
            const container = document.getElementById('communityPosts');
            
            if (posts.length === 0) {
                container.innerHTML = '<p class="text-center" style="color: var(--text-muted);">No posts yet. Be the first to share.</p>';
                return;
            }
            
            const categoryLabels = {
                'stress': 'Stress',
                'relationships': 'Relationships',
                'family': 'Family',
                'study': 'Study Pressure',
                'healing': 'Healing'
            };
            
            container.innerHTML = posts.map(post => {
                const date = new Date(post.date);
                const formattedDate = date.toLocaleDateString('en-IN', { 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                return `
                    <div class="community-post">
                        <div class="flex justify-between items-start mb-3">
                            <span class="category-tag">${categoryLabels[post.category] || post.category}</span>
                            <span class="text-sm" style="color: var(--text-muted);">${formattedDate}</span>
                        </div>
                        <p class="mb-4" style="color: var(--text-dark);">${post.content}</p>
                        <div class="flex items-center gap-4">
                            <button class="flex items-center gap-2 text-sm" style="color: var(--saffron-muted);" onclick="upvotePost(${post.id})">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                                </svg>
                                ${post.upvotes}
                            </button>
                            <button class="text-sm" style="color: var(--text-muted);" onclick="toggleCommentForm(${post.id})">Reply</button>
                        </div>
                        <div id="commentForm-${post.id}" class="hidden mt-4">
                            <input type="text" class="w-full p-2 rounded-lg border-2 mb-2" style="border-color: var(--border-warm); background: var(--bg-warm);" placeholder="Write a supportive reply..." id="commentInput-${post.id}">
                            <button class="btn-primary text-sm py-2 px-4" onclick="addComment(${post.id})">Post Reply</button>
                        </div>
                        <div id="comments-${post.id}" class="mt-3">
                            ${post.comments.map(comment => `
                                <div class="ml-4 p-3 rounded-lg mt-2" style="background: var(--bg-warm);">
                                    <p class="text-sm" style="color: var(--text-dark);">${comment.text}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function upvotePost(postId) {
            const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
            const post = posts.find(p => p.id === postId);
            if (post) {
                post.upvotes++;
                localStorage.setItem('communityPosts', JSON.stringify(posts));
                loadCommunityPosts();
            }
        }

        function toggleCommentForm(postId) {
            const form = document.getElementById(`commentForm-${postId}`);
            form.classList.toggle('hidden');
        }

        function addComment(postId) {
            const input = document.getElementById(`commentInput-${postId}`);
            const text = input.value.trim();
            
            if (!text) {
                alert('Please write a comment.');
                return;
            }
            
            const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
            const post = posts.find(p => p.id === postId);
            if (post) {
                post.comments.push({ text: text, date: new Date().toISOString() });
                localStorage.setItem('communityPosts', JSON.stringify(posts));
                loadCommunityPosts();
            }
        }

        // ============================================
        // SHANTI MODAL
        // ============================================
        function openShantiModal() {
            document.getElementById('shantiModal').classList.remove('hidden');
        }

        function closeShantiModal() {
            document.getElementById('shantiModal').classList.add('hidden');
        }

        function quickBreathing() {
            closeShantiModal();
            showPage('chat');
            goToLayer(4);
            showRegulationTool('breathing');
        }

        function quickGrounding() {
            closeShantiModal();
            showPage('chat');
            goToLayer(4);
            showRegulationTool('grounding');
        }

        // ============================================
        // STAGGER ANIMATIONS
        // ============================================
        function initStaggerAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationPlayState = 'running';
                    }
                });
            }, { threshold: 0.1 });
            
            document.querySelectorAll('.stagger-item').forEach(item => {
                item.style.animationPlayState = 'paused';
                observer.observe(item);
            });
        }

        // ============================================
        // INITIALIZATION
        // ============================================
        document.addEventListener('DOMContentLoaded', function() {
            initStaggerAnimations();
            
            // Initialize with sample community posts if none exist
            if (!localStorage.getItem('communityPosts')) {
                const samplePosts = [
                    {
                        id: 1,
                        date: new Date(Date.now() - 86400000).toISOString(),
                        category: 'healing',
                        content: 'Today I realized that it\'s okay to not be okay. Taking small steps is still progress.',
                        upvotes: 5,
                        comments: []
                    },
                    {
                        id: 2,
                        date: new Date(Date.now() - 172800000).toISOString(),
                        category: 'study',
                        content: 'Board exams are stressing me out, but the breathing exercises here really help calm my nerves before studying.',
                        upvotes: 3,
                        comments: []
                    }
                ];
                localStorage.setItem('communityPosts', JSON.stringify(samplePosts));
            }
        });

        // Close modal on background click
        document.getElementById('shantiModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeShantiModal();
            }
        });

        // Keyboard accessibility
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeShantiModal();
            }
        });
    