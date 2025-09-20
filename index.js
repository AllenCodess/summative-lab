// Select elements from the HTML
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const definitionEl = document.getElementById("definition");
const audioEl = document.getElementById("audio"); // audio element in HTML

// Listen for form submission
form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stop page reload

  const word = input.value.trim();
  if (word === "") return;

  // Show loading message and hide audio
  definitionEl.innerHTML = "Loading...";
  audioEl.style.display = "none";
  audioEl.src = "";

  // Fetch data from dictionary API
  fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
    .then(function(response) {
      if (!response.ok) throw new Error("Word not found");
      return response.json();
    })
    .then(function(data) {
      const entry = data[0];

      // Build definitions and synonyms
      let meaningsHTML = "";
      entry.meanings.forEach(function(meaning) {
        meaningsHTML += "<h3>" + meaning.partOfSpeech + "</h3>";
        meaningsHTML += "<ul>";
        meaning.definitions.forEach(function(def) {
          let synonymsText = "";
          if (def.synonyms && def.synonyms.length > 0) {
            synonymsText = " (Synonyms: " + def.synonyms.join(", ") + ")";
          }
          meaningsHTML += "<li>" + def.definition + synonymsText + "</li>";
        });
        meaningsHTML += "</ul>";
      });
      definitionEl.innerHTML = meaningsHTML;

      // Check for audio and play if available
      let audioFound = false;
      for (let i = 0; i < entry.phonetics.length; i++) {
        if (entry.phonetics[i].audio) {
          audioEl.src = entry.phonetics[i].audio;
          audioEl.style.display = "block"; // show audio player
          audioFound = true;
          break;
        }
      }
      if (!audioFound) audioEl.style.display = "none";
    })
    .catch(function(error) {
      definitionEl.textContent = "Error: " + error.message;
      audioEl.style.display = "none";
    });
});