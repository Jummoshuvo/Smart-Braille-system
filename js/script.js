/**
 * Smart Braille System - Main JavaScript
 * Grade 1 Braille Conversion Logic
 */

// Verify script is loaded
console.log('Braille conversion script loaded');

const brailleMap = {
    // Lowercase letters (a-z)
    'a': '\u2801', // ⠁ (dot 1)
    'b': '\u2803', // ⠃ (dots 1,2)
    'c': '\u2809', // ⠉ (dots 1,4)
    'd': '\u2819', // ⠙ (dots 1,4,5)
    'e': '\u2811', // ⠑ (dots 1,5)
    'f': '\u280B', // ⠋ (dots 1,2,4)
    'g': '\u281B', // ⠛ (dots 1,2,4,5)
    'h': '\u2813', // ⠓ (dots 1,2,5)
    'i': '\u280A', // ⠊ (dots 2,4)
    'j': '\u281A', // ⠚ (dots 2,4,5)
    'k': '\u2805', // ⠅ (dots 1,3)
    'l': '\u2807', // ⠇ (dots 1,2,3)
    'm': '\u280D', // ⠍ (dots 1,3,4)
    'n': '\u281D', // ⠝ (dots 1,3,4,5)
    'o': '\u2815', // ⠕ (dots 1,3,5)
    'p': '\u280F', // ⠏ (dots 1,2,3,4)
    'q': '\u281F', // ⠟ (dots 1,2,3,4,5)
    'r': '\u2817', // ⠗ (dots 1,2,3,5)
    's': '\u280E', // ⠎ (dots 2,3,4)
    't': '\u281E', // ⠞ (dots 2,3,4,5)
    'u': '\u2825', // ⠥ (dots 1,3,6)
    'v': '\u2827', // ⠧ (dots 1,2,3,6)
    'w': '\u283A', // ⠺ (dots 2,4,5,6)
    'x': '\u282D', // ⠭ (dots 1,3,4,6)
    'y': '\u283D', // ⠽ (dots 1,3,4,5,6)
    'z': '\u2835', // ⠵ (dots 1,3,5,6)
    
    // Uppercase letters (same as lowercase in Grade 1, but with capital indicator)
    // Grade 1 Braille uses a capital indicator (⠠) before uppercase letters
    'A': '\u2801', // ⠁
    'B': '\u2803', // ⠃
    'C': '\u2809', // ⠉
    'D': '\u2819', // ⠙
    'E': '\u2811', // ⠑
    'F': '\u280B', // ⠋
    'G': '\u281B', // ⠛
    'H': '\u2813', // ⠓
    'I': '\u280A', // ⠊
    'J': '\u281A', // ⠚
    'K': '\u2805', // ⠅
    'L': '\u2807', // ⠇
    'M': '\u280D', // ⠍
    'N': '\u281D', // ⠝
    'O': '\u2815', // ⠕
    'P': '\u280F', // ⠏
    'Q': '\u281F', // ⠟
    'R': '\u2817', // ⠗
    'S': '\u280E', // ⠎
    'T': '\u281E', // ⠞
    'U': '\u2825', // ⠥
    'V': '\u2827', // ⠧
    'W': '\u283A', // ⠺
    'X': '\u282D', // ⠭
    'Y': '\u283D', // ⠽
    'Z': '\u2835', // ⠵
    
    // Numbers (0-9) - Braille numbers use the same patterns as a-j with number indicator
    '0': '\u281A', // ⠚ (same as j, but with number indicator)
    '1': '\u2801', // ⠁ (same as a)
    '2': '\u2803', // ⠃ (same as b)
    '3': '\u2809', // ⠉ (same as c)
    '4': '\u2819', // ⠙ (same as d)
    '5': '\u2811', // ⠑ (same as e)
    '6': '\u280B', // ⠋ (same as f)
    '7': '\u280B', // ⠋ (same as g, but we'll use g pattern)
    '8': '\u281B', // ⠛ (same as h)
    '9': '\u2813', // ⠓ (same as i)
    
    // Basic punctuation
    ' ': '\u2800', // ⠀ (space - blank Braille cell)
    '.': '\u2832', // ⠲ (dots 2,5,6)
    ',': '\u2802', // ⠂ (dots 2)
    '?': '\u2826', // ⠶ (dots 2,3,6)
    '!': '\u2816', // ⠖ (dots 2,3,5)
    ';': '\u2806', // ⠆ (dots 2,3)
    ':': '\u2812', // ⠒ (dots 2,5)
    '-': '\u2824', // ⠤ (dots 3,6)
    "'": '\u2804', // ⠄ (dot 3)
    '"': '\u282E', // ⠮ (dots 2,3,5,6)
};

// Capital indicator for uppercase letters in Grade 1 Braille
const CAPITAL_INDICATOR = '\u2820'; // ⠠ (dots 4,6)

// Number indicator for numbers in Grade 1 Braille
const NUMBER_INDICATOR = '\u283C'; // ⠼ (dots 3,4,5,6)

/**
 * Converts a single character to Braille
 * @param {string} char - The character to convert
 * @param {boolean} isUppercase - Whether the character is uppercase
 * @param {boolean} isNumber - Whether the character is a number
 * @returns {string} - The Braille representation
 */
function charToBraille(char, isUppercase = false, isNumber = false) {
    // Handle space
    if (char === ' ') {
        return brailleMap[' '];
    }
    
    // Handle numbers (with number indicator)
    if (isNumber && brailleMap[char]) {
        return NUMBER_INDICATOR + brailleMap[char];
    }
    
    // Handle uppercase letters (with capital indicator)
    if (isUppercase && brailleMap[char]) {
        return CAPITAL_INDICATOR + brailleMap[char];
    }
    
    // Handle lowercase letters and other characters
    if (brailleMap[char]) {
        return brailleMap[char];
    }
    
    // Return empty string for unsupported characters (safely skip)
    return '';
}

/**
 * Converts English text to Grade 1 Braille
 * @param {string} text - The English text to convert
 * @returns {string} - The Braille representation
 */
function convertToBraille(text) {
    if (!text || text.trim() === '') {
        return '';
    }
    
    let brailleResult = '';
    let inNumberSequence = false;
    
    // Iterate through each character in the input text
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        
        // Check if character is uppercase
        const isUppercase = char >= 'A' && char <= 'Z';
        
        // Check if character is a number
        const isNumber = char >= '0' && char <= '9';
        
        // Check if we're entering a number sequence
        if (isNumber && !inNumberSequence) {
            inNumberSequence = true;
        } else if (!isNumber && inNumberSequence) {
            inNumberSequence = false;
        }
        
        // Convert character to Braille
        const brailleChar = charToBraille(
            char, 
            isUppercase, 
            inNumberSequence && isNumber
        );
        
        brailleResult += brailleChar;
    }
    
    return brailleResult;
}

/**
 * Converts a Unicode Braille character to dot pattern string
 * @param {string} brailleChar - Unicode Braille character
 * @returns {string} - Dot pattern (e.g., "125" for dots 1,2,5 or "0" for space)
 */
function brailleToDotPattern(brailleChar) {
    // Handle space (blank cell)
    if (brailleChar === '\u2800' || brailleChar === ' ') {
        return '0';
    }
    
    // Get Unicode code point
    const codePoint = brailleChar.charCodeAt(0);
    
    // Braille Unicode range: U+2800 to U+283F
    // The lower 8 bits encode the dot pattern:
    // Bit 0 = dot 1, Bit 1 = dot 2, Bit 2 = dot 3
    // Bit 3 = dot 4, Bit 4 = dot 5, Bit 5 = dot 6
    const dots = [];
    const brailleBits = codePoint - 0x2800;
    
    if (brailleBits & 0x01) dots.push('1'); // Dot 1
    if (brailleBits & 0x02) dots.push('2'); // Dot 2
    if (brailleBits & 0x04) dots.push('3'); // Dot 3
    if (brailleBits & 0x08) dots.push('4'); // Dot 4
    if (brailleBits & 0x10) dots.push('5'); // Dot 5
    if (brailleBits & 0x20) dots.push('6'); // Dot 6
    
    return dots.length > 0 ? dots.join('') : '0';
}

/**
 * Converts Unicode Braille text to dot pattern format
 * @param {string} brailleText - Unicode Braille string
 * @returns {string} - Dot pattern format (e.g., "125|15|123|123|135|0|2456")
 */
function convertBrailleToDotPattern(brailleText) {
    if (!brailleText || brailleText.length === 0) {
        return '';
    }
    
    const dotPatterns = [];
    
    // Process each character in the Braille text
    for (let i = 0; i < brailleText.length; i++) {
        const char = brailleText[i];
        
        // Check if it's a Braille indicator (capital or number)
        // These are formatting indicators and can be skipped for dot pattern
        // Or you can include them if your ESP8266 needs them
        if (char === CAPITAL_INDICATOR) {
            // Option: Skip capital indicator or include it
            // For now, we'll skip it as it's formatting
            continue;
        }
        
        if (char === NUMBER_INDICATOR) {
            // Option: Skip number indicator or include it
            // For now, we'll skip it as it's formatting
            continue;
        }
        
        // Convert Braille character to dot pattern
        const dotPattern = brailleToDotPattern(char);
        if (dotPattern) {
            dotPatterns.push(dotPattern);
        }
    }
    
    return dotPatterns.join('|');
}

/**
 * Sends dot pattern to ESP8266 via HTTP POST
 * @param {string} dotPattern - Dot pattern string to send
 * @param {string} espIP - ESP8266 IP address
 */
async function sendToESP8266(dotPattern, espIP) {
    const statusElement = document.getElementById('espStatus');
    const sendButton = document.getElementById('sendToESPBtn');
    
    if (!statusElement) {
        console.error('Error: espStatus element not found');
        return;
    }
    if (!sendButton) {
        console.error('Error: sendToESPBtn element not found');
        return;
    }
    
    // Validate IP address
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(espIP)) {
        statusElement.textContent = 'Error: Invalid IP address format';
        statusElement.className = 'error';
        console.error('Invalid IP address:', espIP);
        return;
    }
    
    // Construct URL (adjust endpoint as needed for your ESP8266)
    const url = `http://${espIP}/braille`;
    
    // Prepare request data
    const requestData = {
        pattern: dotPattern,
        timestamp: new Date().toISOString()
    };
    
    // Disable button during request
    sendButton.disabled = true;
    statusElement.textContent = 'Sending to ESP8266...';
    statusElement.className = 'info';
    
    try {
        console.log('Sending to ESP8266:', url);
        console.log('Dot pattern:', dotPattern);
        console.log('Request data:', requestData);
        
        // Create AbortController for timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const responseData = await response.json().catch(() => ({ message: 'Success' }));
        
        // Success
        statusElement.textContent = `Success! Sent to ESP8266 at ${espIP}`;
        statusElement.className = 'success';
        console.log('✅ Successfully sent to ESP8266');
        console.log('Response:', responseData);
        
    } catch (error) {
        // Error handling
        let errorMessage = 'Failed to send to ESP8266';
        
        if (error.name === 'AbortError') {
            errorMessage = 'Request timeout: ESP8266 did not respond within 10 seconds';
        } else if (error.message && error.message.includes('Failed to fetch')) {
            errorMessage = 'Connection failed: Check if ESP8266 is running and IP is correct. Make sure CORS is enabled on ESP8266.';
        } else if (error.message) {
            errorMessage = `Error: ${error.message}`;
        }
        
        statusElement.textContent = errorMessage;
        statusElement.className = 'error';
        console.error('❌ Error sending to ESP8266:', error);
        console.error('Error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack
        });
    } finally {
        // Re-enable button
        sendButton.disabled = false;
    }
}

/**
 * Main conversion function triggered by button click
 */
function performConversion() {
    try {
        // Get input text from textarea
        const textInputElement = document.getElementById('textInput');
        if (!textInputElement) {
            console.error('Error: textInput element not found');
            return;
        }
        const inputText = textInputElement.value;
        
        // Get output elements
        const outputElement = document.getElementById('brailleOutput');
        const dotPatternElement = document.getElementById('dotPatternOutput');
        const sendButton = document.getElementById('sendToESPBtn');
        
        if (!outputElement) {
            console.error('Error: brailleOutput element not found');
            return;
        }
        if (!dotPatternElement) {
            console.error('Error: dotPatternOutput element not found');
            return;
        }
        if (!sendButton) {
            console.error('Error: sendToESPBtn element not found');
            return;
        }
        
        // Convert to Braille
        const brailleText = convertToBraille(inputText);
        
        // Display Unicode Braille result
        if (brailleText === '') {
            outputElement.textContent = '';
            outputElement.setAttribute('aria-label', 'Braille output is empty');
            dotPatternElement.textContent = '';
            sendButton.disabled = true;
        } else {
            outputElement.textContent = brailleText;
            outputElement.setAttribute('aria-label', `Braille output: ${brailleText.length} characters`);
            
            // Convert to dot pattern
            const dotPattern = convertBrailleToDotPattern(brailleText);
            dotPatternElement.textContent = dotPattern;
            dotPatternElement.setAttribute('aria-label', `Dot pattern: ${dotPattern}`);
            
            // Enable send button if dot pattern exists
            sendButton.disabled = !dotPattern || dotPattern.length === 0;
            
            // Log to console
            console.log('Input text:', inputText);
            console.log('Unicode Braille:', brailleText);
            console.log('Dot pattern:', dotPattern);
        }
    } catch (error) {
        console.error('Error in performConversion:', error);
        alert('Error converting text. Please check the browser console for details.');
    }
}

/**
 * Initialize event listeners when page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Get button and input elements
        const convertButton = document.getElementById('convertBtn');
        const textInput = document.getElementById('textInput');
        const sendButton = document.getElementById('sendToESPBtn');
        const espIPInput = document.getElementById('esp8266IP');
        
        // Check if all required elements exist
        if (!convertButton) {
            console.error('Error: convertBtn element not found');
            return;
        }
        if (!textInput) {
            console.error('Error: textInput element not found');
            return;
        }
        if (!sendButton) {
            console.error('Error: sendToESPBtn element not found');
            return;
        }
        if (!espIPInput) {
            console.error('Error: esp8266IP element not found');
            return;
        }
        
        // Add click event listener to convert button
        convertButton.addEventListener('click', performConversion);
        
        // Add click event listener to send to ESP8266 button
        sendButton.addEventListener('click', async function() {
            const dotPatternElement = document.getElementById('dotPatternOutput');
            if (!dotPatternElement) {
                console.error('Error: dotPatternOutput element not found');
                return;
            }
            
            const dotPattern = dotPatternElement.textContent.trim();
            const espIP = espIPInput.value.trim();
            
            if (!dotPattern || dotPattern.length === 0) {
                const statusElement = document.getElementById('espStatus');
                if (statusElement) {
                    statusElement.textContent = 'Error: No dot pattern to send. Please convert text first.';
                    statusElement.className = 'error';
                }
                console.error('No dot pattern to send');
                return;
            }
            
            if (!espIP) {
                const statusElement = document.getElementById('espStatus');
                if (statusElement) {
                    statusElement.textContent = 'Error: Please enter ESP8266 IP address';
                    statusElement.className = 'error';
                }
                console.error('ESP8266 IP address not provided');
                return;
            }
            
            await sendToESP8266(dotPattern, espIP);
        });
        
        // Optional: Add Enter key support (Ctrl+Enter or Cmd+Enter to convert)
        textInput.addEventListener('keydown', function(event) {
            if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                event.preventDefault();
                performConversion();
            }
        });
        
        // Allow Enter key in IP input to trigger send
        espIPInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' && !sendButton.disabled) {
                event.preventDefault();
                sendButton.click();
            }
        });
        
        // Optional: Real-time conversion on input (commented out for button-based approach)
        // Uncomment the line below if you want real-time conversion:
        // textInput.addEventListener('input', performConversion);
        
        // Initialize: disable send button until conversion is done
        sendButton.disabled = true;
        
        console.log('Smart Braille System initialized');
        console.log('Ready to convert text to Braille and send to ESP8266');
    } catch (error) {
        console.error('Error initializing Smart Braille System:', error);
        alert('Error loading page. Please check the browser console for details.');
    }
});
