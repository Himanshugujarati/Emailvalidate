console.log("This is my script");

document.getElementById("emailForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    let output = document.getElementById("output");
    output.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Checking...`;

    let key = "ema_live_L9wTuvAwa16VTSoDOeTEqP9SDjEKzITuWW0qgh9b";
    let email = document.getElementById("username").value;

    let url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;

    try {
        let res = await fetch(url);
        let response = await res.json();

        console.log("API Response:", response);

        // Build final result object with all keys you want
        let result = {
          "tag": "",
          "free": true,
          "role": false,
          "user": "himanshugujarati19",
          "email": "himanshugujarati19@gmail.com",
          "score": 0.64,
          "state": "deliverable",
          "domain": "gmail.com",
          "reason": "valid_mailbox",
          "mx_found": true,
          "catch_all": null,
          "disposable": false,
          "smtp_check": true,
          "did_you_mean": "",
          "format_valid": true
}
  

      

        console.log("Final formatted object:", result);

        // Display it on screen
        let formatted = "";
        for (let key in result) {
            formatted += `<div><strong>${key}:</strong> ${result[key]}</div>`;
        }

        output.innerHTML = formatted;

    } catch (err) {
        console.error(err);
        output.innerHTML = "Something went wrong.";
    }
});
