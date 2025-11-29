const form = document.getElementById("form")



form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const name = e.target.userName.value.trim().toLowerCase();
    const email = e.target.userEmail.value.trim().toLowerCase();
    try {
        const backendGotting = await axios.get('https://jsonplaceholder.typicode.com/users');
        const backendUsers = backendGotting.data
        console.log(backendUsers);
        const foundUser = backendUsers.find(user =>
            user.name.toLowerCase() === name && user.email.toLowerCase() === email
        );
        if (foundUser) {
            const container = document.getElementById("container")
            container.classList.remove("container")
            container.classList.add("none")
            alert("خوش آمدید")
            if (container.classList == "none") {
                const helloText = 'hello to your page ms/mr ' + name;
                const helloTextH1 = document.getElementById("helloTextH1")
                helloTextH1.innerHTML = helloText
                helloTextH1.classList.add("hh1")
            }

        }
        else {
            alert("رمز عبور یا ایمیل اشتباه است")
        }
    } catch (error) {
        console.error("خطا:", error.message);
    }
})

