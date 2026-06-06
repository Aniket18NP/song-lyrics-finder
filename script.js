async function getLyrics() {
    const artist = document.getElementById("artist").value.trim();
    const song = document.getElementById("song").value.trim();
    const lyricsBox = document.getElementById("lyrics");

    if (!artist || !song) {
        lyricsBox.textContent = "Please enter artist and song name.";
        return;
    }

    lyricsBox.textContent = "Loading lyrics...";

    try {
        const response = await fetch(
            `https://api.lyrics.ovh/v1/${artist}/${song}`
        );

        const data = await response.json();

        if (data.lyrics) {
            lyricsBox.textContent = data.lyrics;
        } else {
            lyricsBox.textContent = "Lyrics not found.";
        }
    } catch (error) {
        lyricsBox.textContent = "Something went wrong.";
    }
}