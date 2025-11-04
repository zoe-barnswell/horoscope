// Horoscope data for each zodiac sign
const horoscopes = {
    aries: [
        "Today is a day of bold action, Aries! Your natural leadership qualities will shine, and you'll find opportunities to take charge. Trust your instincts and don't hesitate to make important decisions. Romance is in the air, so keep your heart open.",
        "The stars align in your favor today, Aries. Your energy is high, and you're ready to tackle any challenge that comes your way. Focus on your goals and trust that the universe supports your ambitions. A surprise encounter could change your day.",
        "Adventure calls to you today, fiery Aries. Step outside your comfort zone and explore new possibilities. Your courage and determination will help you overcome obstacles. Remember to balance your enthusiasm with patience."
    ],
    taurus: [
        "Stability and comfort are your focus today, Taurus. Take time to appreciate the beauty around you and enjoy the simple pleasures in life. Your practical approach will help you make solid financial decisions. Trust in your steady progress.",
        "Today brings opportunities for growth and prosperity, Taurus. Your grounded nature will help you navigate any challenges with grace. Focus on building lasting relationships and investing in your future. Patience is your greatest strength.",
        "The universe encourages you to indulge in self-care today, Taurus. Take time to relax and recharge. Your persistence will pay off in unexpected ways. Trust your values and don't compromise on what matters most to you."
    ],
    gemini: [
        "Communication is key today, Gemini! Your quick wit and charm will open doors and create exciting opportunities. Expect interesting conversations and new connections. Stay curious and explore different perspectives.",
        "Today is perfect for learning and sharing ideas, Gemini. Your adaptable nature will help you navigate changing situations with ease. Keep an open mind and be ready for surprises. A message or call could bring exciting news.",
        "Your dual nature helps you see both sides of every situation today, Gemini. Use this gift to mediate conflicts and find creative solutions. Social activities will bring joy and inspiration. Trust your intuition in matters of the heart."
    ],
    cancer: [
        "Emotions run deep today, Cancer. Trust your intuition and listen to your heart. Your nurturing nature will bring comfort to those around you. Take time for reflection and connect with loved ones. Home is where your heart finds peace.",
        "Today encourages emotional healing and growth, Cancer. Your sensitivity is a strength that allows you to understand others deeply. Focus on creating a safe, comfortable environment for yourself and those you care about.",
        "The moon's energy supports your emotional well-being today, Cancer. Trust your feelings and don't be afraid to express your needs. Family and home matters take priority. Your caring nature will be appreciated by those around you."
    ],
    leo: [
        "Your natural charisma is on full display today, Leo! Step into the spotlight and let your creativity shine. Your confidence will inspire others and attract opportunities. Romance and recognition are in the stars for you.",
        "Today is your day to shine, Leo! Your leadership qualities will be recognized, and you'll find yourself in positions of influence. Trust your creative instincts and don't be shy about expressing yourself. The universe celebrates your boldness.",
        "Passion and energy drive you forward today, Leo. Your enthusiasm is contagious and will inspire those around you. Take risks and pursue your dreams with confidence. Your generous heart will be rewarded with love and appreciation."
    ],
    virgo: [
        "Details matter today, Virgo. Your analytical mind will help you solve problems and improve systems. Focus on organization and efficiency. Small improvements will lead to significant gains. Trust your practical wisdom.",
        "Today brings opportunities for self-improvement and service, Virgo. Your attention to detail will be appreciated by others. Take care of your health and well-being. Your helpful nature will create positive karma.",
        "Your methodical approach will serve you well today, Virgo. Focus on completing tasks and helping others. Your perfectionist nature is a gift when channeled positively. Remember to appreciate your progress and celebrate small wins."
    ],
    libra: [
        "Balance and harmony are your focus today, Libra. Your diplomatic nature will help resolve conflicts and create peace. Relationships take center stage, and your charm will work wonders. Trust your sense of fairness.",
        "Today is perfect for partnership and collaboration, Libra. Your ability to see all perspectives makes you a valuable mediator. Focus on creating beauty and harmony in your surroundings. Love and friendship will flourish.",
        "The scales of justice tip in your favor today, Libra. Your natural sense of balance will help you make fair decisions. Social connections and artistic pursuits bring joy. Trust your intuition when it comes to relationships."
    ],
    scorpio: [
        "Transformation is in the air today, Scorpio. Your intensity and passion will help you dive deep into matters that matter. Trust your instincts and don't be afraid to explore hidden truths. Your magnetic presence will attract what you need.",
        "Today brings opportunities for deep emotional connections and transformation, Scorpio. Your mysterious nature intrigues others, and your intuition is particularly strong. Focus on letting go of what no longer serves you.",
        "Your powerful energy will help you achieve your goals today, Scorpio. Trust in your ability to regenerate and transform. Secrets may be revealed, bringing clarity. Your passionate nature will guide you toward meaningful experiences."
    ],
    sagittarius: [
        "Adventure and exploration call to you today, Sagittarius! Your optimism and enthusiasm will open new doors. Seek knowledge and expand your horizons through travel, learning, or new experiences. Your philosophical nature will guide you.",
        "Today is perfect for pursuing your dreams and expanding your world, Sagittarius. Your adventurous spirit will lead you to exciting opportunities. Trust your intuition and don't be afraid to take calculated risks. Freedom is your greatest value.",
        "The universe encourages you to explore new territories today, Sagittarius. Your natural curiosity will lead to discoveries and insights. Share your wisdom and inspire others with your optimistic outlook. Big picture thinking serves you well."
    ],
    capricorn: [
        "Ambition and discipline drive you forward today, Capricorn. Your hard work will be recognized, and you'll make steady progress toward your goals. Focus on building lasting structures and long-term plans. Your patience will pay off.",
        "Today brings opportunities for career advancement and achievement, Capricorn. Your practical approach and determination will help you overcome obstacles. Trust in your ability to build something lasting. Recognition for your efforts is coming.",
        "Your responsible nature will guide you to success today, Capricorn. Focus on your goals and stay committed to your path. Your wisdom and experience are valuable assets. Take time to appreciate how far you've come."
    ],
    aquarius: [
        "Innovation and originality are your strengths today, Aquarius. Your unique perspective will help you see solutions others miss. Embrace your independence and don't be afraid to think outside the box. Social causes and friendships bring meaning.",
        "Today encourages you to embrace your individuality, Aquarius. Your humanitarian spirit will inspire others and create positive change. Technology and new ideas will play an important role. Trust your vision for a better future.",
        "Your forward-thinking nature will lead to breakthroughs today, Aquarius. Connect with like-minded people and share your innovative ideas. Your ability to see possibilities will open doors. Friendship and community support your goals."
    ],
    pisces: [
        "Intuition and creativity flow strongly today, Pisces. Trust your dreams and pay attention to your inner voice. Your compassionate nature will help others, and your artistic talents will shine. Take time for spiritual reflection.",
        "Today brings opportunities for emotional healing and creative expression, Pisces. Your sensitivity is a gift that allows you to connect deeply with others. Trust your intuition and don't be afraid to show your vulnerability.",
        "The mystical and intuitive side of you is activated today, Pisces. Your dreams may hold important messages. Your compassion and empathy will be appreciated by those around you. Creative pursuits and spiritual practices will nourish your soul."
    ]
};

// Sign names for display
const signNames = {
    aries: "♈ Aries",
    taurus: "♉ Taurus",
    gemini: "♊ Gemini",
    cancer: "♋ Cancer",
    leo: "♌ Leo",
    virgo: "♍ Virgo",
    libra: "♎ Libra",
    scorpio: "♏ Scorpio",
    sagittarius: "♐ Sagittarius",
    capricorn: "♑ Capricorn",
    aquarius: "♒ Aquarius",
    pisces: "♓ Pisces"
};

// Zodiac sign descriptions and characteristics
const signDescriptions = {
    aries: {
        description: "Aries is the first sign of the zodiac, symbolizing new beginnings and raw energy. As a fire sign, Aries individuals are known for their boldness, courage, and pioneering spirit. They are natural leaders who aren't afraid to blaze new trails and take on challenges head-first. Their enthusiasm is contagious, and they possess an unwavering determination to achieve their goals.",
        traits: ["Bold and ambitious", "Confident and courageous", "Enthusiastic and optimistic", "Independent and pioneering", "Competitive and energetic"],
        element: "Fire",
        planet: "Mars",
        quality: "Cardinal",
        dateRange: "March 21 - April 19"
    },
    taurus: {
        description: "Taurus is an earth sign known for its grounded, practical nature and appreciation for life's pleasures. Taureans are reliable, patient, and devoted individuals who value stability and comfort. They have a strong connection to the physical world and often possess a refined taste for beauty, art, and sensory experiences. Their determination is legendary, and once they set their mind to something, they see it through to the end.",
        traits: ["Reliable and patient", "Practical and grounded", "Devoted and loyal", "Appreciative of beauty", "Strong-willed and determined"],
        element: "Earth",
        planet: "Venus",
        quality: "Fixed",
        dateRange: "April 20 - May 20"
    },
    gemini: {
        description: "Gemini is an air sign characterized by quick wit, adaptability, and a love for communication. Represented by the Twins, Geminis possess a dual nature that makes them versatile and multifaceted. They are intellectually curious, social butterflies who thrive on variety and mental stimulation. Their ability to see multiple perspectives makes them excellent communicators and natural networkers.",
        traits: ["Adaptable and versatile", "Curious and intellectual", "Communicative and witty", "Social and outgoing", "Quick-thinking and clever"],
        element: "Air",
        planet: "Mercury",
        quality: "Mutable",
        dateRange: "May 21 - June 20"
    },
    cancer: {
        description: "Cancer is a water sign deeply connected to emotions, intuition, and nurturing. Like the crab that represents them, Cancers have a hard exterior protecting a soft, sensitive interior. They are deeply caring individuals who form strong emotional bonds with family and loved ones. Their intuitive nature allows them to sense others' feelings, making them compassionate and empathetic friends and partners.",
        traits: ["Nurturing and protective", "Intuitive and emotional", "Loyal and devoted", "Compassionate and caring", "Imaginative and creative"],
        element: "Water",
        planet: "Moon",
        quality: "Cardinal",
        dateRange: "June 21 - July 22"
    },
    leo: {
        description: "Leo is a fire sign that radiates warmth, confidence, and creativity. Ruled by the Sun, Leos naturally shine and often find themselves in the spotlight. They are generous, big-hearted individuals with a flair for drama and self-expression. Their natural charisma and leadership abilities inspire others, and they possess a strong sense of pride and dignity. Leos love to create, perform, and share their talents with the world.",
        traits: ["Confident and charismatic", "Generous and warm-hearted", "Creative and dramatic", "Natural leader", "Proud and dignified"],
        element: "Fire",
        planet: "Sun",
        quality: "Fixed",
        dateRange: "July 23 - August 22"
    },
    virgo: {
        description: "Virgo is an earth sign known for its analytical mind, attention to detail, and practical approach to life. Virgos are perfectionists who take pride in their work and strive for excellence in everything they do. They possess a strong desire to serve others and improve systems, making them valuable problem-solvers. Their methodical nature and critical thinking skills help them organize chaos and create order.",
        traits: ["Analytical and detail-oriented", "Practical and methodical", "Helpful and service-oriented", "Perfectionist and organized", "Intelligent and modest"],
        element: "Earth",
        planet: "Mercury",
        quality: "Mutable",
        dateRange: "August 23 - September 22"
    },
    libra: {
        description: "Libra is an air sign symbolized by the scales, representing balance, harmony, and justice. Librans are diplomatic, fair-minded individuals who seek beauty and equilibrium in all aspects of life. They are natural peacemakers with a strong sense of fairness and an appreciation for art and aesthetics. Their charm and social grace make them popular, and they excel at creating harmonious relationships and environments.",
        traits: ["Diplomatic and fair-minded", "Social and charming", "Peaceful and balanced", "Artistic and aesthetic", "Cooperative and gracious"],
        element: "Air",
        planet: "Venus",
        quality: "Cardinal",
        dateRange: "September 23 - October 22"
    },
    scorpio: {
        description: "Scorpio is a water sign known for its intensity, passion, and mysterious nature. Scorpios are deeply emotional and possess incredible willpower and determination. They have a natural ability to see beneath the surface and uncover hidden truths, making them excellent at research and investigation. Their loyalty is unmatched, and they form profound, transformative connections with those they trust.",
        traits: ["Passionate and intense", "Resourceful and determined", "Loyal and trustworthy", "Mysterious and magnetic", "Transformative and powerful"],
        element: "Water",
        planet: "Pluto (and Mars)",
        quality: "Fixed",
        dateRange: "October 23 - November 21"
    },
    sagittarius: {
        description: "Sagittarius is a fire sign characterized by optimism, adventure, and a philosophical outlook on life. Represented by the Archer, Sagittarians are always aiming for higher knowledge and broader horizons. They are free-spirited travelers and truth-seekers who value independence and personal growth. Their enthusiasm and positive attitude are infectious, and they inspire others to expand their minds and explore new possibilities.",
        traits: ["Optimistic and adventurous", "Philosophical and open-minded", "Honest and straightforward", "Independent and freedom-loving", "Enthusiastic and energetic"],
        element: "Fire",
        planet: "Jupiter",
        quality: "Mutable",
        dateRange: "November 22 - December 21"
    },
    capricorn: {
        description: "Capricorn is an earth sign known for its ambition, discipline, and practical wisdom. Symbolized by the mountain goat, Capricorns are patient climbers who achieve success through hard work and perseverance. They are responsible, traditional individuals who value structure and long-term planning. Their mature, serious nature often makes them wise beyond their years, and they excel at building lasting foundations in both career and personal life.",
        traits: ["Ambitious and disciplined", "Responsible and reliable", "Patient and persistent", "Practical and strategic", "Traditional and wise"],
        element: "Earth",
        planet: "Saturn",
        quality: "Cardinal",
        dateRange: "December 22 - January 19"
    },
    aquarius: {
        description: "Aquarius is an air sign known for its innovative thinking, humanitarian spirit, and independent nature. Aquarians are visionaries who think outside the box and often ahead of their time. They are deeply concerned with social causes and making the world a better place. Their unique perspective and intellectual approach to life make them fascinating individuals who value friendship, freedom, and progressive ideas.",
        traits: ["Innovative and original", "Humanitarian and progressive", "Independent and unique", "Intellectual and analytical", "Friendly and idealistic"],
        element: "Air",
        planet: "Uranus (and Saturn)",
        quality: "Fixed",
        dateRange: "January 20 - February 18"
    },
    pisces: {
        description: "Pisces is a water sign known for its compassionate, intuitive, and dreamy nature. Represented by two fish swimming in opposite directions, Pisceans possess a dual nature that makes them deeply empathetic yet sometimes escapist. They are highly creative and imaginative individuals with strong spiritual inclinations. Their ability to feel and understand emotions on a profound level makes them compassionate healers and artists.",
        traits: ["Compassionate and empathetic", "Intuitive and psychic", "Creative and artistic", "Gentle and wise", "Romantic and idealistic"],
        element: "Water",
        planet: "Neptune (and Jupiter)",
        quality: "Mutable",
        dateRange: "February 19 - March 20"
    }
};

// DOM elements - Horoscope tab
const zodiacSelect = document.getElementById('zodiac-sign');
const getHoroscopeBtn = document.getElementById('get-horoscope');
const horoscopeResult = document.getElementById('horoscope-result');
const signNameElement = document.getElementById('sign-name');
const currentDateElement = document.getElementById('current-date');
const horoscopeTextElement = document.getElementById('horoscope-text');
const newHoroscopeBtn = document.getElementById('new-horoscope');

// DOM elements - Star sign tab
const birthdayInput = document.getElementById('birthday');
const findSignBtn = document.getElementById('find-sign');
const signResult = document.getElementById('sign-result');
const resultSignName = document.getElementById('result-sign-name');
const resultDateRange = document.getElementById('result-date-range');
const signDescriptionText = document.getElementById('sign-description-text');
const signTraitsList = document.getElementById('sign-traits-list');
const signElement = document.getElementById('sign-element');
const signPlanet = document.getElementById('sign-planet');
const signQuality = document.getElementById('sign-quality');
const newSignSearchBtn = document.getElementById('new-sign-search');

// DOM elements - Tab navigation
const tabBtns = document.querySelectorAll('.tab-btn');
const horoscopeTab = document.getElementById('horoscope-tab');
const starSignTab = document.getElementById('star-sign-tab');

// Get current date
function getCurrentDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return today.toLocaleDateString('en-US', options);
}

// Get random horoscope for a sign
function getRandomHoroscope(sign) {
    const horoscopeList = horoscopes[sign];
    if (!horoscopeList || horoscopeList.length === 0) {
        return "Sorry, no horoscope available for this sign.";
    }
    const randomIndex = Math.floor(Math.random() * horoscopeList.length);
    return horoscopeList[randomIndex];
}

// Display horoscope
function displayHoroscope(sign) {
    if (!sign) {
        alert('Please select your zodiac sign first!');
        return;
    }

    const horoscope = getRandomHoroscope(sign);
    const signName = signNames[sign];
    const currentDate = getCurrentDate();

    signNameElement.textContent = signName;
    currentDateElement.textContent = currentDate;
    horoscopeTextElement.textContent = horoscope;

    horoscopeResult.classList.remove('hidden');
    
    // Scroll to result
    horoscopeResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Event listeners
getHoroscopeBtn.addEventListener('click', () => {
    const selectedSign = zodiacSelect.value;
    displayHoroscope(selectedSign);
});

newHoroscopeBtn.addEventListener('click', () => {
    const selectedSign = zodiacSelect.value;
    if (selectedSign) {
        displayHoroscope(selectedSign);
    } else {
        horoscopeResult.classList.add('hidden');
        zodiacSelect.focus();
    }
});

// Allow Enter key to submit
zodiacSelect.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getHoroscopeBtn.click();
    }
});

// ========== STAR SIGN FINDER FUNCTIONS ==========

// Calculate zodiac sign from birthday
function getZodiacSign(month, day) {
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'pisces';
}

// Display zodiac sign information
function displaySignInfo(sign) {
    const info = signDescriptions[sign];
    const name = signNames[sign];

    resultSignName.textContent = name;
    resultDateRange.textContent = info.dateRange;
    signDescriptionText.textContent = info.description;
    
    // Clear and populate traits list
    signTraitsList.innerHTML = '';
    info.traits.forEach(trait => {
        const li = document.createElement('li');
        li.textContent = trait;
        signTraitsList.appendChild(li);
    });

    signElement.textContent = info.element;
    signPlanet.textContent = info.planet;
    signQuality.textContent = info.quality;

    signResult.classList.remove('hidden');
    
    // Scroll to result
    signResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Event listener for finding zodiac sign
findSignBtn.addEventListener('click', () => {
    const birthday = birthdayInput.value;
    
    if (!birthday) {
        alert('Please enter your birthday!');
        return;
    }

    const date = new Date(birthday);
    const month = date.getMonth() + 1; // JavaScript months are 0-indexed
    const day = date.getDate();

    const sign = getZodiacSign(month, day);
    displaySignInfo(sign);
});

// Event listener for searching another birthday
newSignSearchBtn.addEventListener('click', () => {
    signResult.classList.add('hidden');
    birthdayInput.value = '';
    birthdayInput.focus();
});

// Allow Enter key to submit birthday
birthdayInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        findSignBtn.click();
    }
});

// ========== TAB NAVIGATION ==========

// Tab switching functionality
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Remove active class from all tabs and buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        horoscopeTab.classList.remove('active');
        starSignTab.classList.remove('active');
        
        // Add active class to clicked button and corresponding tab
        btn.classList.add('active');
        if (targetTab === 'horoscope') {
            horoscopeTab.classList.add('active');
        } else if (targetTab === 'star-sign') {
            starSignTab.classList.add('active');
        }
    });
});

