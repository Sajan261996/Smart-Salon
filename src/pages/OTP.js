import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function OTP({ navigation }) {
  const [otp, setOtp] = useState('');

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Enter OTP</Text>

      <TextInput
        placeholder="OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <TouchableOpacity
        onPress={() => navigation.replace('Location')}
        style={{ padding: 15, backgroundColor: '#000' }}
      >
        <Text style={{ color: '#fff' }}>Verify</Text>
      </TouchableOpacity>

      <Text style={{ marginTop: 10 }}>Resend OTP in 30s</Text>
    </View>
  );
}
