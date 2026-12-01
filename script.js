
let appliances = [];
let currentLanguage = "en";

const translations = {
  en: {
    added: "Appliance added successfully!",
    empty: "Please enter all appliance details correctly.",
    adviceTitle: "Energy Saving Recommendations",
    noData: "Add appliances to receive energy advice.",
    advice: "Switch off lights and fans when not in use. Use LED bulbs and avoid unnecessary electricity consumption.",
    unit: "kWh",
    bill: "Estimated monthly bill"
  },
  te: {
    added: "విద్యుత్ పరికరం విజయవంతంగా జోడించబడింది!",
    empty: "దయచేసి అన్ని వివరాలను సరిగ్గా నమోదు చేయండి.",
    adviceTitle: "విద్యుత్ ఆదా సూచనలు",
    noData: "సూచనలు పొందడానికి పరికరాలను జోడించండి.",
    advice: "అవసరం లేనప్పుడు లైట్లు మరియు ఫ్యాన్లను ఆపివేయండి. LED బల్బులను ఉపయోగించండి. విద్యుత్‌ను వృథా చేయవద్దు.",
    unit: "యూనిట్లు",
    bill: "అంచనా నెలవారీ బిల్లు"
  }
};

function addAppliance() {
  const name = document.getElementById("appliance").value.trim();
  const power = Number(document.getElementById("power").value);
  const hours = Number(document.getElementById("hours").value);
  const quantity = Number(document.getElementById("quantity").value);

  if (!name || power <= 0 || hours < 0 || hours > 24 ||
      quantity <= 0 || !Number.isFinite(power + hours + quantity)) {
    alert(translations[currentLanguage].empty);
    return;
  }

  appliances.push({ name, power, hours, quantity });

  document.getElementById("appliance").value = "";
  document.getElementById("power").value = "";
  document.getElementById("hours").value = "";
  document.getElementById("quantity").value = "";

  updateResults();
  displayAppliances();
  alert(translations[currentLanguage].added);
}

function updateResults() {
  let dailyEnergy = 0;

  appliances.forEach(item => {
    dailyEnergy +=
      (item.power * item.hours * item.quantity) / 1000;
  });

  const monthlyEnergy = dailyEnergy * 30;
  const rate = Number(document.getElementById("rate").value) || 0;
  const monthlyBill = monthlyEnergy * rate;

  document.getElementById("daily").textContent =
    dailyEnergy.toFixed(2) + " kWh";

  document.getElementById("monthly").textContent =
    monthlyEnergy.toFixed(2) + " kWh";

  document.getElementById("bill").textContent =
    "₹" + monthlyBill.toFixed(2);

  generateAdvice(monthlyEnergy);
}

function displayAppliances() {
  const list = document.getElementById("applianceList");
  list.innerHTML = "";

  appliances.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent =
      `${item.name} - ${item.power} W × ${item.hours} hours × ${item.quantity}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.onclick = () => {
      appliances.splice(index, 1);
      updateResults();
      displayAppliances();
    };

    li.appendChild(removeButton);
    list.appendChild(li);
  });
}

function generateAdvice(monthlyEnergy) {
  const adviceBox = document.getElementById("advice");

  if (appliances.length === 0) {
    adviceBox.textContent = translations[currentLanguage].noData;
    return;
  }

  let advice = translations[currentLanguage].advice;

  if (monthlyEnergy > 200) {
    advice += currentLanguage === "te"
      ? " మీ ఇంటి విద్యుత్ వినియోగం ఎక్కువగా ఉంది. ఎక్కువ విద్యుత్ వాడే పరికరాలను పరిశీలించండి."
      : " Your household consumption is relatively high. Check appliances that use more electricity.";
  } else {
    advice += currentLanguage === "te"
      ? " మీ విద్యుత్ వినియోగాన్ని క్రమం తప్పకుండా పరిశీలించండి."
      : " Monitor your electricity usage regularly.";
  }

  adviceBox.textContent = advice;
}

function changeLanguage() {
  currentLanguage = document.getElementById("language").value;
  updateResults();
}

function speakAdvice() {
  const text = document.getElementById("advice").textContent;

  if (!("speechSynthesis" in window)) {
    alert("Voice support is not available in this browser.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = currentLanguage === "te" ? "te-IN" : "en-IN";
  speech.rate = 0.85;

  window.speechSynthesis.speak(speech);
}

document.getElementById("rate").addEventListener("input", updateResults);

updateResults();
