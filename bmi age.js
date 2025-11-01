        document.addEventListener('DOMContentLoaded', function() {
            const calculateBtn = document.getElementById('calculate-btn');
            const ageInput = document.getElementById('age');
            const genderSelect = document.getElementById('gender');
            const weightInput = document.getElementById('weight');
            const heightCmInput = document.getElementById('height-cm');
            const heightFtInput = document.getElementById('height-ft');
            const heightInInput = document.getElementById('height-in');
            const bmiValue = document.querySelector('.bmi-value');
            const bmiCategory = document.querySelector('.bmi-category');
            const ageGroupText = document.getElementById('age-group-text');
            const progressFill = document.querySelector('.progress-fill');
            const unitRadios = document.querySelectorAll('input[name="units"]');
            const heightMetric = document.getElementById('height-metric');
            const heightImperial = document.getElementById('height-imperial');
            const healthTipText = document.getElementById('health-tip-text');
            
            // Chart bars
            const underweightBar = document.querySelector('.underweight-bar');
            const normalBar = document.querySelector('.normal-bar');
            const overweightBar = document.querySelector('.overweight-bar');
            const obeseBar = document.querySelector('.obese-bar');
            
            // Visualization elements
            const body = document.querySelector('.body');
            const arms = document.querySelector('.arms');
            const dumbbell = document.querySelector('.dumbbell');
            const weights = document.querySelectorAll('.weight');

            // Unit switching
            unitRadios.forEach(radio => {
                radio.addEventListener('change', function() {
                    if (this.value === 'metric') {
                        heightMetric.style.display = 'block';
                        heightImperial.style.display = 'none';
                    } else {
                        heightMetric.style.display = 'none';
                        heightImperial.style.display = 'block';
                    }
                });
            });

            calculateBtn.addEventListener('click', calculateBMI);

            function calculateBMI() {
                const age = parseInt(ageInput.value);
                const gender = genderSelect.value;
                const weight = parseFloat(weightInput.value);
                const unitSystem = document.querySelector('input[name="units"]:checked').value;

                let height, bmi;
                
                if (isNaN(age) || age < 2 || age > 120) {
                    showError('Please enter a valid age between 2 and 120.');
                    return;
                }
                
                if (unitSystem === 'metric') {
                    height = parseFloat(heightCmInput.value) / 100; // Convert to meters
                    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
                        showError('Please enter valid weight and height values.');
                        return;
                    }
                    bmi = weight / (height * height);
                } else {
                    const feet = parseFloat(heightFtInput.value);
                    const inches = parseFloat(heightInInput.value);
                    if (isNaN(weight) || isNaN(feet) || isNaN(inches) || weight <= 0 || feet <= 0) {
                        showError('Please enter valid weight and height values.');
                        return;
                    }
                    height = (feet * 12 + inches) * 0.0254; // Convert to meters
                    bmi = weight / (height * height);
                }

                // Adjust BMI interpretation based on age
                const adjustedBMI = adjustBMIForAge(bmi, age);
                displayResult(adjustedBMI, age, gender);
                updateProgressBar(adjustedBMI);
                updateChart(adjustedBMI);
                updateVisualization(adjustedBMI);
                updateHealthTip(adjustedBMI, age, gender);
            }

            function adjustBMIForAge(bmi, age) {
                // For children and teens, BMI interpretation is age and gender specific
                // This is a simplified version - in reality, specialized charts are used
                if (age < 18) {
                    // For demonstration purposes, we'll slightly adjust the thresholds
                    // In a real application, you would use CDC growth charts
                    return bmi;
                } else if (age >= 65) {
                    // For older adults, slightly higher BMI may be acceptable
                    return bmi;
                }
                return bmi;
            }

            function getAgeGroup(age) {
                if (age < 18) return "Child/Teen";
                if (age < 25) return "Young Adult";
                if (age < 45) return "Adult";
                if (age < 65) return "Middle Age";
                return "Senior";
            }

            function showError(message) {
                bmiValue.textContent = '--';
                bmiCategory.textContent = 'Invalid Input';
                bmiCategory.style.background = '#f8d7da';
                bmiCategory.style.color = '#721c24';
                ageGroupText.textContent = '';
                healthTipText.textContent = message;
                
                // Reset progress and chart
                progressFill.style.width = '0%';
                underweightBar.style.height = '0%';
                normalBar.style.height = '0%';
                overweightBar.style.height = '0%';
                obeseBar.style.height = '0%';
                
                // Reset visualization
                body.style.background = '#3498db';
                body.style.width = '80px';
                body.style.height = '120px';
                arms.style.width = '140px';
                dumbbell.style.width = '160px';
                weights.forEach(weight => {
                    weight.style.height = '60px';
                    weight.style.background = '#e74c3c';
                });
            }

            function displayResult(bmi, age, gender) {
                bmiValue.textContent = bmi.toFixed(1);
                
                let category, color, bgColor;
                if (bmi < 18.5) {
                    category = 'Underweight';
                    color = '#f39c12';
                    bgColor = '#fef5e7';
                } else if (bmi < 25) {
                    category = 'Normal Weight';
                    color = '#2ecc71';
                    bgColor = '#eafaf1';
                } else if (bmi < 30) {
                    category = 'Overweight';
                    color = '#e67e22';
                    bgColor = '#fef9e7';
                } else {
                    category = 'Obese';
                    color = '#e74c3c';
                    bgColor = '#fdedec';
                }
                
                bmiCategory.textContent = category;
                bmiCategory.style.color = color;
                bmiCategory.style.background = bgColor;
                bmiValue.style.color = color;
                
                // Display age group
                const ageGroup = getAgeGroup(age);
                ageGroupText.textContent = `${age} years old, ${gender}, ${ageGroup}`;
            }

            function updateProgressBar(bmi) {
                let progressWidth;
                
                if (bmi < 18.5) {
                    progressWidth = (bmi / 18.5) * 25;
                    progressFill.style.background = 'linear-gradient(90deg, #f39c12, #e67e22)';
                } else if (bmi < 25) {
                    progressWidth = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25;
                    progressFill.style.background = 'linear-gradient(90deg, #2ecc71, #27ae60)';
                } else if (bmi < 30) {
                    progressWidth = 50 + ((bmi - 25) / (30 - 25)) * 25;
                    progressFill.style.background = 'linear-gradient(90deg, #e67e22, #d35400)';
                } else {
                    progressWidth = 75 + Math.min(((bmi - 30) / 20) * 25, 25);
                    progressFill.style.background = 'linear-gradient(90deg, #e74c3c, #c0392b)';
                }
                
                progressFill.style.width = `${progressWidth}%`;
            }

            function updateChart(bmi) {
                // Reset all bars
                underweightBar.style.height = '0%';
                normalBar.style.height = '0%';
                overweightBar.style.height = '0%';
                obeseBar.style.height = '0%';
                
                // Calculate heights based on BMI
                if (bmi < 18.5) {
                    underweightBar.style.height = '100%';
                } else if (bmi < 25) {
                    underweightBar.style.height = '100%';
                    normalBar.style.height = '100%';
                } else if (bmi < 30) {
                    underweightBar.style.height = '100%';
                    normalBar.style.height = '100%';
                    overweightBar.style.height = '100%';
                } else {
                    underweightBar.style.height = '100%';
                    normalBar.style.height = '100%';
                    overweightBar.style.height = '100%';
                    obeseBar.style.height = '100%';
                }
            }

            function updateVisualization(bmi) {
                // Reset to default position
                body.style.background = '#3498db';
                body.style.width = '80px';
                body.style.height = '120px';
                arms.style.width = '140px';
                dumbbell.style.width = '160px';
                
                weights.forEach(weight => {
                    weight.style.height = '60px';
                    weight.style.background = '#e74c3c';
                });
                
                // Adjust based on BMI
                if (bmi < 18.5) {
                    // Underweight - thinner body, smaller weights
                    body.style.width = '60px';
                    body.style.height = '110px';
                    body.style.background = '#f39c12';
                    arms.style.width = '120px';
                    dumbbell.style.width = '140px';
                    weights.forEach(weight => {
                        weight.style.height = '40px';
                        weight.style.background = '#f39c12';
                    });
                } else if (bmi < 25) {
                    // Normal - balanced, medium weights
                    body.style.background = '#2ecc71';
                    weights.forEach(weight => {
                        weight.style.background = '#2ecc71';
                    });
                } else if (bmi < 30) {
                    // Overweight - thicker body, heavier weights
                    body.style.width = '100px';
                    body.style.height = '130px';
                    body.style.background = '#e67e22';
                    arms.style.width = '160px';
                    dumbbell.style.width = '180px';
                    weights.forEach(weight => {
                        weight.style.height = '70px';
                        weight.style.background = '#e67e22';
                    });
                } else {
                    // Obese - much thicker body, very heavy weights
                    body.style.width = '120px';
                    body.style.height = '150px';
                    body.style.background = '#e74c3c';
                    arms.style.width = '180px';
                    dumbbell.style.width = '200px';
                    weights.forEach(weight => {
                        weight.style.height = '80px';
                        weight.style.background = '#e74c3c';
                    });
                }
            }

            function updateHealthTip(bmi, age, gender) {
                let tip;
                const ageGroup = getAgeGroup(age);
                
                if (bmi < 18.5) {
                    if (age < 18) {
                        tip = "For growing children, focus on nutrient-dense foods to support healthy development. Consult a pediatrician for personalized advice.";
                    } else if (age >= 65) {
                        tip = "As we age, maintaining muscle mass is important. Consider nutrient-rich foods and light strength training to support healthy weight.";
                    } else {
                        tip = "Consider increasing your calorie intake with nutrient-rich foods and strength training to build muscle mass.";
                    }
                } else if (bmi < 25) {
                    if (age < 18) {
                        tip = "Great! Maintain a balanced diet and regular physical activity to support healthy growth and development.";
                    } else if (age >= 65) {
                        tip = "Excellent! Continue with a balanced diet and regular activity to maintain your health and mobility.";
                    } else {
                        tip = "Great job! Maintain your healthy weight with a balanced diet and regular physical activity.";
                    }
                } else if (bmi < 30) {
                    if (age < 18) {
                        tip = "Focus on healthy eating habits and regular physical activity. Limit screen time and sugary drinks.";
                    } else if (age >= 65) {
                        tip = "A balanced diet and regular light exercise can help maintain a healthy weight. Consult your doctor for personalized advice.";
                    } else {
                        tip = "Try incorporating more physical activity into your routine and focus on a balanced diet to reach a healthy weight.";
                    }
                } else {
                    if (age < 18) {
                        tip = "Consult with a pediatrician for a healthy weight management plan tailored to your age and growth needs.";
                    } else if (age >= 65) {
                        tip = "Consult with your healthcare provider for a safe weight management plan considering any age-related health conditions.";
                    } else {
                        tip = "Consult with a healthcare provider for a personalized weight management plan. Small, consistent changes can make a big difference.";
                    }
                }
                
                healthTipText.textContent = tip;
            }
        });