function computePolkadotScore(ascii) {
  const lines = ascii.split("\n");

  // Find the line containing Angelica's pupils/lips
  const lipsLine = lines.find(line => line.includes("• ; •"));

  // Get x-coordinate range
  const lipStart = lipsLine.indexOf("•");
  const lipEnd = lipsLine.lastIndexOf("•");

  // Pupils are represented using 3 characters: • ; •
  const pupilChars = 3;

  let inside = 0;
  let outside = 0;

  // Count all polkadots (O)
  for (const line of lines) {
    for (let x = 0; x < line.length; x++) {
      if (line[x] === "O") {
        if (x >= lipStart && x <= lipEnd) {
          inside++;
        } else {
          outside++;
        }
      }
    }
  }

  return outside + inside * pupilChars;
}

const asciiArt = `
              ,   ,-',
        ,', ,'  ','  ,'   ÅÑGË£ÏÇÄ †(–)Ë ßRÄ†
      '-',  '      ,'
          ' -,    ',
              ' -, ',                                         , - - -,
             ('''''' ®'''''''')                        ,,,,,    ,-' -,''''''''',
              \` ~„''\`„~ '                          ',  ,', -' , -,'' ''''''''',
                  "„  " - „                   „ - ",®,-'     \`~~' '''''''
                 „"         " „         „ - "      ,',,,',
               „-" " " " " " " ~~~~~~" - „       ,'
            „" –,'' ~ ,       • ; •          "      "„
            """";      ' - , ,  ; , , , - '' ' ' -,_ ', ',
           , -' ' ',           ,'    ,'             ',~', ',
         ,'         ' - , ,()' /\\    ',          (),'¯ ,'   \`¸\`;
         ',                            \` \` \` \` \` \`      ,-,,,-'
           '-,                                  ,¬  ,-'
              ' -, ~            ~~~~~~' ' \` ,-'
                  \`~-,,,,,,,      ,,,,,,,,,,-~'
      ('('('(,,,              ;    ;                •Å(V)åö•
       '-, '-,'''      ,-';\`,\`'ˆˆˆˆˆˆ ,' ;' ' -,           •97•
         ;¯ ;      ;  ;  ', ; ; ,'  ;  ‚¸  ' -,        •••
         ;   ;     ;       '''''''''''    \`\`'-,',  ,'
         ;   ;, -¬;    O   O   O  O   '-',,,,,,,,,,,,
         ;        ;  O   O     O O    O  ,'     O     ,'
          ' - - ' \`;    O        O  O    O   O    ,'
               ,-'   O    O    O  O      O    O   ,'
            ,-' O O  O   O        O        O ,'
         ,-'   O      O   O   O     O  O     ,'
      ,-'  O    O    O  O   O   O O O   O,-'-,
       \`\`¬ -,,,,,,,-¬~,~~~~~~~~~--',)  (' -,
                    ',   (',                     ' -,    '-,
                     ',)  (',                        \`-,)  ' -,
                      ',    ',                           \`-,  ,',-----,
                       ',)   ;                              \`\\,- ---'
                   ¸,,,,'‡  (;
                  (¸,,,,,';_'\\ ßy §(V)òó†(–)775 ™
`;

const score = computePolkadotScore(asciiArt);

console.log("Polkadot Score:", score);