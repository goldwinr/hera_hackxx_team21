import AudioRecorderPlayer from "react-native-audio-recorder-player";

const recorder = new AudioRecorderPlayer();

const startRecording = async () => {
  await recorder.startRecorder();
};

const stopRecording = async () => {
  const result = await recorder.stopRecorder();
  console.log(result);
};