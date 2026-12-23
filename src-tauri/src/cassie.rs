use std::error::Error;
//use espeak_ng::EspeakNg;

#[tauri::command]
pub fn cassie_speak(text: String, volume: f32) -> Result<(), String> {
    // let engine = EspeakNg::new("en").map_err(|e| e.to_string())?; //TODO: Uncomment later

    /*let ipa = engine.text_to_phonemes("hello world").map_err(|e| e.to_string())?;
    assert_eq!(ipa, "hɛlˈəʊ wˈɜːld");

    let (samples, rate) = engine.synth("hello world").map_err(|e| e.to_string())?;
    assert_eq!(rate, 22050);*/

    // let (samples, rate) = engine.synth(&text).map_err(|e| e.to_string())?;

    // crate::audio::play_audio(samples, rate, volume)?;

    Ok(())
}