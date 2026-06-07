import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Modal, FlatList, StatusBar } from 'react-native';

// Rwanda Theme Colors
const COLORS = {
  green: '#20603D',
  blue: '#00A1DE',
  yellow: '#FAD201',
  white: '#FFFFFF',
  gray: '#F5F5F5',
  darkGray: '#333333',
  lightGray: '#E0E0E0'
};

const LOCATIONS = ['Nyabugogo', 'Remera', 'Kimironko', 'Kigali CBD', 'Gisozi', 'Kacyiru', 'Kabuga', 'Huye', 'Musanze', 'Rubavu', 'Rusizi'];

// Mock Data
const MOCK_ROUTES = [
  { id: '1', from: 'Nyabugogo', to: 'Remera', time: '08:00 AM', fare: 300, bus: 'RW-01' },
  { id: '2', from: 'Nyabugogo', to: 'Kigali CBD', time: '08:30 AM', fare: 250, bus: 'RW-02' },
  { id: '3', from: 'Remera', to: 'Kimironko', time: '09:00 AM', fare: 200, bus: 'RW-03' },
  { id: '4', from: 'Kigali CBD', to: 'Gisozi', time: '09:30 AM', fare: 350, bus: 'RW-04' },
  { id: '5', from: 'Kacyiru', to: 'Kabuga', time: '10:00 AM', fare: 400, bus: 'RW-05' },
  { id: '6', from: 'Kigali CBD', to: 'Musanze', time: '11:00 AM', fare: 2500, bus: 'RW-06' },
  { id: '7', from: 'Kigali CBD', to: 'Huye', time: '12:00 PM', fare: 3000, bus: 'RW-07' },
  { id: '8', from: 'Kigali CBD', to: 'Rubavu', time: '01:00 PM', fare: 3500, bus: 'RW-08' },
  { id: '9', from: 'Kigali CBD', to: 'Rusizi', time: '02:00 PM', fare: 4000, bus: 'RW-09' },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fromLoc, setFromLoc] = useState('');
  const [toLoc, setToLoc] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [ticket, setTicket] = useState(null);
  const [showNotif, setShowNotif] = useState(false);
  const [tripHistory, setTripHistory] = useState([]);

  // Splash Screen Timer
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => setCurrentScreen('login'), 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = () => {
    if (phoneNumber.length >= 10) {
      setCurrentScreen('search');
      // Simulate a delayed bus notification after 5 seconds
      setTimeout(() => setShowNotif(true), 5000);
    } else {
      Alert.alert('Error', 'Please enter a valid 10-digit phone number');
    }
  };

  const handleSearch = () => {
    if (!fromLoc || !toLoc) {
      Alert.alert('Error', 'Please select both departure and destination');
      return;
    }
    const results = MOCK_ROUTES.filter(r => 
      (r.from === fromLoc && r.to === toLoc) || 
      (fromLoc === 'Kigali CBD' && r.from === 'Kigali CBD') // Fallback for demo
    );
    // If no exact match, show some mock results for demo purposes
    setSearchResults(results.length > 0 ? results : MOCK_ROUTES.slice(0, 3));
    setCurrentScreen('results');
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }
    // Simulate payment processing
    Alert.alert('Processing', `Processing payment via ${paymentMethod}...`, [
      { text: 'OK', onPress: () => {
        const newTicket = {
          ...selectedRoute,
          ticketId: `RW${Math.floor(Math.random() * 1000000)}`,
          date: new Date().toLocaleDateString(),
          status: 'Active'
        };
        setTicket(newTicket);
        setTripHistory([newTicket, ...tripHistory]);
        setCurrentScreen('ticket');
      }}
    ]);
  };

  // --- SCREENS ---

  const SplashScreen = () => (
    <View style={styles.splashContainer}>
      <View style={styles.logoBox}>
        <Text style={styles.logoText}>RideRW</Text>
      </View>
      <Text style={styles.welcomeText}>Welcome to RideRW</Text>
      <View style={styles.flagStrip}>
        <View style={[styles.flagColor, { backgroundColor: COLORS.blue }]} />
        <View style={[styles.flagColor, { backgroundColor: COLORS.yellow }]} />
        <View style={[styles.flagColor, { backgroundColor: COLORS.green }]} />
      </View>
    </View>
  );

  const LoginScreen = () => (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>RideRW</Text>
      <Text style={styles.subHeader}>Enter your phone number to continue</Text>
      <TextInput
        style={styles.input}
        placeholder="+250 7XX XXX XXX"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />
      <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
        <Text style={styles.primaryBtnText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  const SearchScreen = () => (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Find Your Ride</Text>
      
      <Text style={styles.label}>Departure</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
        {LOCATIONS.map(loc => (
          <TouchableOpacity 
            key={loc} 
            style={[styles.chip, fromLoc === loc && styles.chipActive]}
            onPress={() => setFromLoc(loc)}
          >
            <Text style={[styles.chipText, fromLoc === loc && styles.chipTextActive]}>{loc}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.label}>Destination</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
        {LOCATIONS.map(loc => (
          <TouchableOpacity 
            key={loc} 
            style={[styles.chip, toLoc === loc && styles.chipActive]}
            onPress={() => setToLoc(loc)}
          >
            <Text style={[styles.chipText, toLoc === loc && styles.chipTextActive]}>{loc}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleSearch}>
        <Text style={styles.primaryBtnText}>Search Buses</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={() => setCurrentScreen('history')}>
        <Text style={styles.secondaryBtnText}>View Trip History</Text>
      </TouchableOpacity>
    </View>
  );

  const ResultsScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setCurrentScreen('search')} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Available Routes</Text>
      <FlatList
        data={searchResults}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.routeCard}
            onPress={() => { setSelectedRoute(item); setCurrentScreen('payment'); }}
          >
            <Text style={styles.routeBus}>Bus {item.bus}</Text>
            <Text style={styles.routeLoc}>{item.from} ➔ {item.to}</Text>
            <View style={styles.routeDetails}>
              <Text style={styles.routeTime}>🕒 {item.time}</Text>
              <Text style={styles.routeFare}>RWF {item.fare}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  const PaymentScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setCurrentScreen('results')} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Select Payment</Text>
      <Text style={styles.subHeader}>Fare: RWF {selectedRoute?.fare}</Text>

      <TouchableOpacity 
        style={[styles.paymentCard, paymentMethod === 'MTN MoMo' && styles.paymentCardActive]}
        onPress={() => setPaymentMethod('MTN MoMo')}
      >
        <Text style={styles.paymentText}>MTN MoMo</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.paymentCard, paymentMethod === 'Airtel Money' && styles.paymentCardActive]}
        onPress={() => setPaymentMethod('Airtel Money')}
      >
        <Text style={styles.paymentText}>Airtel Money</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.primaryBtn} onPress={handlePayment}>
        <Text style={styles.primaryBtnText}>Pay Now</Text>
      </TouchableOpacity>
    </View>
  );

  const TicketScreen = () => (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Your Ticket</Text>
      <View style={styles.ticketCard}>
        <Text style={styles.ticketId}>Ticket ID: {ticket?.ticketId}</Text>
        <View style={styles.qrPlaceholder}>
          <Text style={styles.qrText}>[ QR CODE ]</Text>
          <Text style={styles.qrSubText}>Scan at the bus terminal</Text>
        </View>
        <Text style={styles.ticketRoute}>{ticket?.from} ➔ {ticket?.to}</Text>
        <Text style={styles.ticketTime}>Departure: {ticket?.time}</Text>
        <Text style={styles.ticketStatus}>Status: {ticket?.status}</Text>
      </View>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => setCurrentScreen('search')}>
        <Text style={styles.primaryBtnText}>Book Another Ride</Text>
      </TouchableOpacity>
    </View>
  );

  const HistoryScreen = () => (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setCurrentScreen('search')} style={styles.backBtn}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Trip History</Text>
      {tripHistory.length === 0 ? (
        <Text style={styles.emptyText}>No trips yet.</Text>
      ) : (
        <FlatList
          data={tripHistory}
          keyExtractor={item => item.ticketId}
          renderItem={({ item }) => (
            <View style={styles.historyCard}>
              <Text style={styles.historyRoute}>{item.from} ➔ {item.to}</Text>
              <Text style={styles.historyDate}>{item.date} | {item.time}</Text>
              <Text style={styles.historyFare}>RWF {item.fare}</Text>
            </View>
          )}
        />
      )}
    </View>
  );

  const NotificationModal = () => (
    <Modal visible={showNotif} transparent animationType="slide">
      <View style={styles.notifOverlay}>
        <View style={styles.notifBox}>
          <Text style={styles.notifTitle}>🚌 Bus Delay Notification</Text>
          <Text style={styles.notifText}>Bus RW-02 from Nyabugogo to Kigali CBD is delayed by 15 minutes due to traffic.</Text>
          <TouchableOpacity style={styles.notifBtn} onPress={() => setShowNotif(false)}>
            <Text style={styles.notifBtnText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" />
      {currentScreen === 'splash' && <SplashScreen />}
      {currentScreen === 'login' && <LoginScreen />}
      {currentScreen === 'search' && <SearchScreen />}
      {currentScreen === 'results' && <ResultsScreen />}
      {currentScreen === 'payment' && <PaymentScreen />}
      {currentScreen === 'ticket' && <TicketScreen />}
      {currentScreen === 'history' && <HistoryScreen />}
      <NotificationModal />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: COLORS.white },
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: COLORS.white },
  
  // Splash
  splashContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.white },
  logoBox: { padding: 20, backgroundColor: COLORS.green, borderRadius: 15, marginBottom: 20 },
  logoText: { fontSize: 32, fontWeight: 'bold', color: COLORS.white },
  welcomeText: { fontSize: 24, fontWeight: '600', color: COLORS.darkGray, marginBottom: 30 },
  flagStrip: { flexDirection: 'row', width: 150, height: 20, borderRadius: 10, overflow: 'hidden' },
  flagColor: { flex: 1 },

  // Typography
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.green, marginBottom: 10 },
  subHeader: { fontSize: 16, color: COLORS.darkGray, marginBottom: 20 },
  label: { fontSize: 16, fontWeight: '600', color: COLORS.darkGray, marginTop: 15, marginBottom: 10 },
  
  // Inputs & Buttons
  input: { borderWidth: 1, borderColor: COLORS.lightGray, borderRadius: 10, padding: 15, fontSize: 16, marginBottom: 20, backgroundColor: COLORS.gray },
  primaryBtn: { backgroundColor: COLORS.yellow, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  primaryBtnText: { fontSize: 18, fontWeight: 'bold', color: COLORS.darkGray },
  secondaryBtn: { padding: 15, alignItems: 'center', marginTop: 10 },
  secondaryBtnText: { fontSize: 16, color: COLORS.blue, fontWeight: '600' },
  backBtn: { marginBottom: 10 },
  backBtnText: { fontSize: 16, color: COLORS.blue, fontWeight: '600' },

  // Chips
  chipContainer: { maxHeight: 50, marginBottom: 10 },
  chip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.gray, marginRight: 10, borderWidth: 1, borderColor: COLORS.lightGray },
  chipActive: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
  chipText: { color: COLORS.darkGray },
  chipTextActive: { color: COLORS.white, fontWeight: 'bold' },

  // Route Cards
  routeCard: { backgroundColor: COLORS.gray, padding: 15, borderRadius: 10, marginBottom: 10, borderLeftWidth: 5, borderLeftColor: COLORS.green },
  routeBus: { fontSize: 14, color: COLORS.blue, fontWeight: 'bold' },
  routeLoc: { fontSize: 18, fontWeight: 'bold', color: COLORS.darkGray, marginVertical: 5 },
  routeDetails: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  routeTime: { fontSize: 14, color: COLORS.darkGray },
  routeFare: { fontSize: 16, fontWeight: 'bold', color: COLORS.green },

  // Payment
  paymentCard: { padding: 20, borderRadius: 10, borderWidth: 1, borderColor: COLORS.lightGray, marginBottom: 15, alignItems: 'center', backgroundColor: COLORS.gray },
  paymentCardActive: { borderColor: COLORS.green, backgroundColor: '#E8F5E9' },
  paymentText: { fontSize: 18, fontWeight: 'bold', color: COLORS.darkGray },

  // Ticket
  ticketCard: { backgroundColor: COLORS.gray, padding: 20, borderRadius: 15, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: COLORS.lightGray },
  ticketId: { fontSize: 14, color: COLORS.darkGray, marginBottom: 20 },
  qrPlaceholder: { width: 150, height: 150, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center', borderRadius: 10, marginBottom: 20, borderWidth: 2, borderColor: COLORS.darkGray },
  qrText: { fontSize: 20, fontWeight: 'bold', color: COLORS.darkGray },
  qrSubText: { fontSize: 12, color: COLORS.darkGray },
  ticketRoute: { fontSize: 20, fontWeight: 'bold', color: COLORS.green },
  ticketTime: { fontSize: 16, color: COLORS.darkGray, marginVertical: 5 },
  ticketStatus: { fontSize: 14, color: COLORS.blue, fontWeight: 'bold' },

  // History
  historyCard: { backgroundColor: COLORS.gray, padding: 15, borderRadius: 10, marginBottom: 10 },
  historyRoute: { fontSize: 16, fontWeight: 'bold', color: COLORS.darkGray },
  historyDate: { fontSize: 14, color: COLORS.darkGray, marginVertical: 5 },
  historyFare: { fontSize: 16, fontWeight: 'bold', color: COLORS.green },
  emptyText: { textAlign: 'center', marginTop: 50, color: COLORS.darkGray, fontSize: 16 },

  // Notification
  notifOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  notifBox: { width: '80%', backgroundColor: COLORS.white, padding: 20, borderRadius: 15, alignItems: 'center' },
  notifTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.green, marginBottom: 10 },
  notifText: { fontSize: 14, color: COLORS.darkGray, textAlign: 'center', marginBottom: 20 },
  notifBtn: { backgroundColor: COLORS.blue, padding: 10, borderRadius: 8, width: '100%', alignItems: 'center' },
  notifBtnText: { color: COLORS.white, fontWeight: 'bold' }
});