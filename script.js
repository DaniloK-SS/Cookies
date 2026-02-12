document.querySelector("#setCookie").addEventListener("click", e => {
    e.preventDefault();

    document.cookie = "name=danilo; path=/";
    document.cookie = "test=test1; path=/";

    const date = new Date();
    let expires = 30 * 1000; // 30 sekundi
    date.setTime(date.getTime() + expires);

    document.cookie = `login=1; expires=${date.toUTCString()}; path=/`;

    console.log(document.cookie);
});
