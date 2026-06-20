use std::sync::mpsc;
use cpal::StreamConfig;
use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};

#[tauri::command]
pub fn recording() {
    let host = cpal::default_host();
    let device = host.default_input_device().expect("failed to get default output device");
    println!("Device: {device}");

    let config = device.default_input_config().expect("failed to get default output config");
    println!("Default input config: {:?}", config);

    let (tx, rx) = mpsc::channel();

    let stream = device.build_input_stream(StreamConfig::from(config), move |data: &[f32], _: &_| {
        let _ = tx.send(data.to_vec());
    },
                                           |err| eprintln!("an error occurred on stream: {}", err),
                                           None,
    ).expect("failed to build input stream");

    stream.play().expect("failed to play record stream");

    println!("Recording... Press Ctrl-C to quit.");

    for receiver_buffer in rx {
        println!("Received {} samples", receiver_buffer.len());
    }
}