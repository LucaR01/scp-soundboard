use std::fs::File;
use std::io::BufReader;
use std::num::NonZero;
use std::thread;
use std::time::Duration;
use rodio::{Decoder, MixerDeviceSink, source::Source, Float, DeviceSinkBuilder, Player};
use rodio::buffer::SamplesBuffer;

const ASSETS_PATH: &str = "assets";
const SOUNDS_PATH: &str = "sounds";

/*const SCP_SL_ASSETS_PATH: &str = "assets/SCP-SL/";
const SCP_CB_ASSETS_PATH: &str = "assets/SCP-CB/";*/
const DEFAULT_SLEEP_TIME: u64 = 5;
const DEFAULT_EXTENSION: &str = ".mp3";

//TODO: Create struct per sink_handle invece di ricrearlo ogni volta.

#[tauri::command]
pub fn play_sound(game: String, section: String, key: String, file_name: String, volume: f32) -> Result<u64, String> { // , seconds: Option<u64>, extension: Option<String>
    //let sink_handle = rodio::DeviceSinkBuilder::open_default_sink().expect("open default rodio audio stream"); //TODO: Remove
    let sink_handle = rodio::DeviceSinkBuilder::open_default_sink().map_err(|e| format!("Failed to open audio device: {e}"))?;

    let audio_file_path = format!("{ASSETS_PATH}/{game}/{SOUNDS_PATH}/{section}/{key}/{file_name}");
    println!("audio_file_path: {audio_file_path}"); //TODO: Use logger

    let file = File::open(&audio_file_path).map_err(|_| format!("Audio file not found: {section}/{key}"))?; //.unwrap());

    let buf_reader = BufReader::new(file);

    let player = rodio::Player::connect_new(&sink_handle.mixer());
    // let player = rodio::play(&sink_handle.mixer(), file).unwrap(); //TODO: Remove
    player.set_volume(volume);

    let source = rodio::Decoder::try_from(buf_reader).map_err(|e| format!("Failed to decode audio file: {e}"))?;

    let duration = source.total_duration().unwrap_or(Duration::from_secs(DEFAULT_SLEEP_TIME));
    let duration_ms = duration.as_millis() as u64;

    println!("duration_ms: {duration_ms}"); //TODO: Use logger

    player.append(source);

    std::thread::sleep(duration); // Before it was std::thread::sleep(std::time::Duration::from_secs(5)); // std::time::Duration::from_secs(DEFAULT_SLEEP_TIME)

    Ok(duration_ms)
}

pub(crate) fn play_audio(samples: Vec<i16>, rate: u32, volume: f32) -> Result<(), String> {
    let sink_handle = DeviceSinkBuilder::open_default_sink().map_err(|e| format!("Failed to open audio device: {e}"))?;

    let player = Player::connect_new(&sink_handle.mixer());
    player.set_volume(volume);

    let duration_secs = samples.len() as f32 / rate as f32;

    let channels = NonZero::new(1u16).expect("Channels cannot be zero");
    let sample_rate = NonZero::new(rate).expect("Sample rate cannot be zero");

    //let buffer = SamplesBuffer::new(channels, sample_rate, samples); //TODO: Uncomment
    //player.append(buffer); //TODO: Uncomment

    thread::sleep(Duration::from_secs_f32(duration_secs));

    Ok(())
}