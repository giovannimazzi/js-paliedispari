// # GESTIONE ESERCIZI

let sceltaTutor = 0;

for (; sceltaTutor !== 4; ) {
  //il tutor sceglie l'eserizio da vedere
  sceltaTutor = parseInt(
    prompt(`Ciao Tutor! quale esercizio vuoi vedere:
    
    1) Palindroma
    2) Pari e Dispari

    3) Esci
    
    Inserisci il numero corrispondente alla scelta.`)
  );
  console.log(`sceltaTutor: ${sceltaTutor}`);

  //validazione input del tutor
  if (!sceltaTutor || sceltaTutor < 1 || sceltaTutor > 3) {
    const errMsg = `La scelta: "${sceltaTutor}" non è valida!\n\nRitenta. Grazie`;
    //istruzioni al tutor per ripetere scelta non andata a buon fine
    alert(errMsg);
  } else {
    let selExMsg = `Esercizio selezionato: 1) Palindroma`;
    if (sceltaTutor === 2) {
      selExMsg = selExMsg.replace(`1) Palindroma`, `2) Pari e Dispari`);
    }
    if (sceltaTutor === 3) {
      alert("CIAO! ci vediamo👋");
      throw new Error("Richiesta interruzione programma");
    }
    //informazione al tutor sull'esercizio che ha scelto di vedere
    alert(selExMsg);
  }

  //qui sceltaTutor può solo avere i valori: 1,2
  if (sceltaTutor === 1) {
    // # PALINDROMA
    console.log(`%cESERCIZIO PALINDROMA`, "color: yellow");

    // richiesta input parola da verificare
    const userWord = prompt(
      `-Verificare se una parola è palindroma-\n\nInserire la parola da verificare:`
    ).trim();
    console.log(`userWord: ${userWord}`);

    let outputMsg1 = `Parola inserita: ${userWord}\n\n`;

    // controllo sulla validità dell'input inserito
    if (!userWord) {
      outputMsg1 += `Parola inserita NON valida. Ritenta.`;
      alert(outputMsg1);
      continue;
    }

    // invocazione funzione di valutazione
    const result = isPalindrome(userWord);

    // pubblicazione risultato in console
    console.log(`isPalindrome: ${result}`);

    // costruzione messaggio di output
    let outputMsg1Modifier = result ? " " : " NON ";

    outputMsg1 += `Questa parola${outputMsg1Modifier}è PALINDROMA.`;

    // visualizzazione messaggio di output
    alert(outputMsg1);
  }
  if (sceltaTutor === 2) {
    // # PARI E DISPARI
    console.log(`%cESERCIZIO PARI E DISPARI`, "color: yellowgreen");
  }
}

//definizione funzioni utilizzate

/**
 * This function receive a string and tells you wheter it is "palindrome"
 *
 * @param {string} word the input text.
 * @returns {boolean} the boolean result
 */
function isPalindrome(word) {
  word = word.trim();
  const reverseWord = word.split("").reverse().join("");
  return word === reverseWord;
}
