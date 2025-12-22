import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function FormScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    lessonStart: '', 
    lessonEnd: '', 
    weekCount: '', 
    workingDays: '', 
    prefix: '', 
    hours: ''
  });

  const handleSubmit = () => {
    const { lessonStart, lessonEnd, weekCount, workingDays, prefix, hours } = form;

    if (Object.values(form).some(v => v.trim() === '')) {
      Alert.alert("Required Fields", "Please fill in all fields before submitting.");
      return;
    }

    const startNum = parseInt(lessonStart);
    const endNum = parseInt(lessonEnd);
    const weeksNum = parseInt(weekCount);
    const daysNum = parseInt(workingDays);
    const hoursNum = parseInt(hours);

    if (endNum < startNum) {
      Alert.alert("Invalid Range", "Lesson End must be greater than or equal to Lesson Start.");
      return;
    }

    if (weeksNum <= 0 || daysNum <= 0) {
      Alert.alert("Invalid Schedule", "Week Count and Working Days must be at least 1.");
      return;
    }

    if (hoursNum <= 0) {
      Alert.alert("Invalid Hours", "Hours per day must be at least 1.");
      return;
    }

    router.push({
      pathname: "/schedule",
      params: { ...form } 
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title} allowFontScaling={false}>
        Work Schedule Generator
      </Text>
      
      {(Object.keys(form) as Array<keyof typeof form>).map((key) => (
        <View key={key} style={styles.inputGroup}>
          <Text style={styles.label} allowFontScaling={false}>
            {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
          </Text>
          <TextInput
            style={styles.input}
            value={form[key]}
            onChangeText={(t) => setForm({ ...form, [key]: t })}
            keyboardType={key === 'prefix' ? 'default' : 'numeric'}
            allowFontScaling={false} 
            placeholder={`Enter ${key}`}
            placeholderTextColor="#999"
          />
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText} allowFontScaling={false}>SUBMIT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 12, fontWeight: '600', color: '#666', marginBottom: 5 },
  input: { 
    borderWidth: 1, 
    borderColor: '#ddd', 
    padding: 12, 
    borderRadius: 8, 
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fafafa'
  },
  button: { 
    backgroundColor: '#007AFF', 
    padding: 18, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});