$(document).ready(function () {

    $("#regForm").submit(function (e) {
        e.preventDefault();

        var name = $("#name").val();
        var email = $("#email").val();
        var mobile = $("#mobile").val();
        var course = $("#course").val();

        // Get current date
        var today = new Date();
        var date = today.getDate() + "/" + 
                   (today.getMonth() + 1) + "/" + 
                   today.getFullYear();

        var slipContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Registration Slip</title>
            <style>
                body {
                    font-family: "Segoe UI", sans-serif;
                    background: #e9eef7;
                    padding: 50px;
                }

                .slip {
                    background: white;
                    width: 450px;
                    margin: auto;
                    padding: 30px 35px;
                    border-radius: 12px;
                    box-shadow: 0px 10px 25px rgba(0,0,0,0.2);
                }

                .top-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }

                .date {
                    font-size: 14px;
                    color: #555;
                }

                .title {
                    text-align: center;
                    font-size: 20px;
                    color: #1d2671;
                    margin-bottom: 25px;
                    font-weight: bold;
                }

                .details {
                    font-size: 16px;
                    margin-bottom: 12px;
                    border-bottom: 1px dashed #ccc;
                    padding-bottom: 6px;
                }

                .label {
                    font-weight: 600;
                    color: #333;
                }

                .success {
                    text-align: center;
                    color: green;
                    font-weight: bold;
                    margin: 20px 0;
                }

                .btn {
                    display: block;
                    margin: 25px auto 0;
                    padding: 10px 25px;
                    background: linear-gradient(to right, #1d2671, #c33764);
                    color: white;
                    border: none;
                    border-radius: 20px;
                    cursor: pointer;
                    font-size: 15px;
                }

            </style>
        </head>
        <body>

            <div class="slip">

                <div class="top-row">
                    <div class="date"> Date: ${date}</div>
                </div>

                <div class="title">STUDENT REGISTRATION SLIP</div>

                <div class="details"><span class="label">Full Name:</span> ${name}</div>
                <div class="details"><span class="label">Email ID:</span> ${email}</div>
                <div class="details"><span class="label">Mobile Number:</span> ${mobile}</div>
                <div class="details"><span class="label">Course Selected:</span> ${course}</div>

                <div class="success"> Registration Completed Successfully</div>

                <button class="btn" onclick="window.print()">Print Slip</button>

            </div>

        </body>
        </html>
        `;

        var newWindow = window.open("", "_blank");
        newWindow.document.write(slipContent);
        newWindow.document.close();

        $("#regForm")[0].reset();
    });

});
