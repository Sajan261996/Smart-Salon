import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function Login({ navigation }) {
  const [phone, setPhone] = useState('');
  const [language, setLanguage] = useState('EN');

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Select Language</Text>

      <View style={{ flexDirection: 'row', marginVertical: 10 }}>
        <TouchableOpacity onPress={() => setLanguage('EN')}>
          <Text style={{ marginRight: 10 }}>EN</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setLanguage('HI')}>
          <Text>HI</Text>
        </TouchableOpacity>
      </View>

      <Text>Enter Phone Number</Text>
      <TextInput
        placeholder="10-digit number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, marginVertical: 10, padding: 10 }}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('OTP')}
        style={{ padding: 15, backgroundColor: '#000' }}
      >
        <Text style={{ color: '#fff' }}>Send OTP</Text>
      </TouchableOpacity>
    </View>
  );
}
