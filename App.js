// Simple Hospital Department Information Application
// Name: Abhinav Gogoi | Registration No: 24BHI10060 | Persona No: 10

import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  FlatList,
  Platform,
  ScrollView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const DEPARTMENTS = [
  {
    id: '1',
    name: 'Cardiology',
    icon: '❤️',
    color: '#E53935',
    head: 'Dr. R. Sharma',
    location: 'Block A, 2nd Floor',
    timings: 'Mon – Sat, 9:00 AM – 5:00 PM',
    contact: 'Ext. 201',
    description:
      'Cardiology deals with the diagnosis and treatment of disorders of the heart and blood vessels.',
    services: ['ECG & Echocardiography', 'Angiography & Angioplasty', 'Cardiac Rehabilitation', 'Hypertension Clinic'],
  },
  {
    id: '2',
    name: 'Neurology',
    icon: '🧠',
    color: '#8E24AA',
    head: 'Dr. P. Das',
    location: 'Block B, 3rd Floor',
    timings: 'Mon – Fri, 10:00 AM – 4:00 PM',
    contact: 'Ext. 305',
    description:
      'Neurology focuses on disorders of the brain, spinal cord and nerves, such as stroke, epilepsy and migraine.',
    services: ['EEG & EMG Studies', 'Stroke Care', 'Epilepsy Clinic', 'Headache & Migraine Clinic'],
  },
  {
    id: '3',
    name: 'Orthopaedics',
    icon: '🦴',
    color: '#1E88E5',
    head: 'Dr. A. Baruah',
    location: 'Block C, Ground Floor',
    timings: 'Mon – Sat, 9:00 AM – 3:00 PM',
    contact: 'Ext. 110',
    description:
      'Orthopaedics treats conditions of the musculoskeletal system — bones, joints, ligaments, tendons and muscles.',
    services: ['Fracture Management', 'Joint Replacement', 'Arthroscopy', 'Physiotherapy'],
  },
  {
    id: '4',
    name: 'Dermatology',
    icon: '🧴',
    color: '#FB8C00',
    head: 'Dr. S. Kalita',
    location: 'Block A, 1st Floor',
    timings: 'Tue – Sat, 10:00 AM – 2:00 PM',
    contact: 'Ext. 150',
    description:
      'Dermatology deals with diseases of the skin, hair and nails, including allergies, infections and acne.',
    services: ['Acne & Allergy Clinic', 'Skin Biopsy', 'Laser Therapy', 'Hair & Nail Disorders'],
  },
];

function Header({ title, onBack }) {
  return (
    <View style={styles.header}>
      <Text style={styles.student}>Abhinav Gogoi</Text>
      <Text style={styles.studentSub}>Reg. No: 24BHI10060  |  Persona No: 10</Text>
      <View style={styles.titleRow}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.appTitle}>{title}</Text>
      </View>
    </View>
  );
}

function DepartmentList({ onSelect }) {
  return (
    <FlatList
      data={DEPARTMENTS}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.sectionLabel}>Select a department</Text>}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.card, { borderLeftColor: item.color }]}
          onPress={() => onSelect(item)}
        >
          <Text style={styles.cardIcon}>{item.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSub}>{item.location}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      )}
    />
  );
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function DepartmentDetail({ dept }) {
  return (
    <ScrollView contentContainerStyle={styles.list}>
      <View style={[styles.banner, { backgroundColor: dept.color }]}>
        <Text style={styles.bannerIcon}>{dept.icon}</Text>
        <Text style={styles.bannerTitle}>{dept.name}</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>About</Text>
        <Text style={styles.para}>{dept.description}</Text>
      </View>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>Basic Information</Text>
        <InfoRow label="Head of Dept." value={dept.head} />
        <InfoRow label="Location" value={dept.location} />
        <InfoRow label="OPD Timings" value={dept.timings} />
        <InfoRow label="Contact" value={dept.contact} />
      </View>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>Services</Text>
        {dept.services.map((s) => (
          <Text key={s} style={styles.para}>• {s}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <Header
        title={selected ? 'Department Details' : 'Hospital Departments'}
        onBack={selected ? () => setSelected(null) : null}
      />
      {selected ? (
        <DepartmentDetail dept={selected} />
      ) : (
        <DepartmentList onSelect={setSelected} />
      )}
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F6FA' },
  header: {
    backgroundColor: '#00796B',
    paddingTop: Platform.OS === 'android' ? (RNStatusBar.currentHeight || 24) + 10 : 50,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  student: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  studentSub: { color: '#E0F2F1', fontSize: 13, marginTop: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  backBtn: { marginRight: 10, paddingVertical: 2, paddingHorizontal: 8, backgroundColor: '#004D40', borderRadius: 6 },
  backText: { color: '#fff', fontSize: 15 },
  appTitle: { color: '#fff', fontSize: 20, fontWeight: '600' },
  list: { padding: 16 },
  sectionLabel: { fontSize: 14, color: '#555', marginBottom: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderLeftWidth: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardIcon: { fontSize: 30, marginRight: 14 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#222' },
  cardSub: { fontSize: 13, color: '#777', marginTop: 2 },
  chevron: { fontSize: 28, color: '#aaa' },
  banner: { borderRadius: 12, padding: 20, alignItems: 'center', marginBottom: 14 },
  bannerIcon: { fontSize: 48 },
  bannerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 6 },
  box: { backgroundColor: '#fff', borderRadius: 10, padding: 16, marginBottom: 12, elevation: 1 },
  boxTitle: { fontSize: 16, fontWeight: 'bold', color: '#00796B', marginBottom: 8 },
  para: { fontSize: 15, color: '#333', lineHeight: 22 },
  infoRow: { flexDirection: 'row', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#eee' },
  infoLabel: { width: 120, fontSize: 14, color: '#666' },
  infoValue: { flex: 1, fontSize: 14, color: '#222', fontWeight: '500' },
});
