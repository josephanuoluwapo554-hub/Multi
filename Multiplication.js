function table() {
    let start = Number(document.getElementById("start").value);
    let end = Number(document.getElementById("end").value);
    let length = Number(document.getElementById("length").value);

    let output = "<table>";
    for (let num = start; num <= end; num++) {
      output += `<tr><th colspan="2">
            Table of ${num}</th></tr>`;
      for (let i = 1; i <= length; i++) {
        output += `
                <tr>
                    <td>${num} * ${i}</td>
                    <td>${num * i}</td>
                    </tr>`;
      }
    }
    output += "</table>";

    document.getElementById("output").innerHTML = output;
  }