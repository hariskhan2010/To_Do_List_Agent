// Time Estimation Agent - JavaScript Implementation (Backend Version)
document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const estimateBtn = document.getElementById('estimateBtn');
    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const resultContent = document.getElementById('resultContent');
    const estimatedTime = document.getElementById('estimatedTime');
    const explanation = document.getElementById('explanation');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Enable button when there's text in the input
    taskInput.addEventListener('input', () => {
        estimateBtn.disabled = taskInput.value.trim().length === 0;
    });

    // Handle estimate button click
    estimateBtn.addEventListener('click', estimateTime);

    async function estimateTime() {
        const taskDescription = taskInput.value.trim();

        if (!taskDescription) {
            alert('Please enter a task description');
            return;
        }

        // Show loading spinner and hide previous results
        loadingSpinner.style.display = 'block';
        resultPlaceholder.style.display = 'none';
        resultContent.style.display = 'none';

        try {
            // Send request to backend
            const response = await fetch('/api/estimate-time', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ taskDescription })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to estimate time');
            }

            const data = await response.json();

            if (data.success) {
                estimatedTime.innerHTML = `<strong>Estimated Time:</strong> ${data.estimatedTime}`;
                explanation.innerHTML = `<strong>Explanation:</strong> ${data.explanation}`;
            } else {
                throw new Error(data.error || 'Unknown error occurred');
            }

            // Show the results and hide loading spinner
            resultContent.style.display = 'block';
        } catch (error) {
            console.error('Error estimating time:', error);
            resultPlaceholder.innerHTML = `Error: ${error.message || 'Failed to estimate time'}`;
            resultPlaceholder.style.color = '#d32f2f';
        } finally {
            loadingSpinner.style.display = 'none';
        }
    }

    // Allow Enter key to trigger estimation (with Shift+Enter for new line)
    taskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!estimateBtn.disabled) {
                estimateBtn.click();
            }
        }
    });
});