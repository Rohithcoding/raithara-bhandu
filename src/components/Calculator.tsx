import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import i18n from '../localization/i18n';

const Calculator: React.FC = () => {
  const [cropType, setCropType] = useState('tomato');
  const [landArea, setLandArea] = useState('');
  const [seedCost, setSeedCost] = useState('');
  const [fertilizerCost, setFertilizerCost] = useState('');
  const [laborCost, setLaborCost] = useState('');
  const [irrigationCost, setIrrigationCost] = useState('');
  const [expectedYield, setExpectedYield] = useState('');
  const [marketPrice, setMarketPrice] = useState('');

  const crops = [
    {id: 'tomato', name: 'Tomato (ಟೊಮೇಟೊ)', icon: 'spa'},
    {id: 'rice', name: 'Rice (ಭತ್ತ)', icon: 'grass'},
    {id: 'wheat', name: 'Wheat (ಗೋಧಿ)', icon: 'grain'},
    {id: 'corn', name: 'Corn (ಮಕ್ಕಿ)', icon: 'eco'},
    {id: 'cotton', name: 'Cotton (ಹತ್ತಿ)', icon: 'cotton'},
  ];

  const calculateTotalCost = () => {
    const total = 
      parseFloat(seedCost || '0') +
      parseFloat(fertilizerCost || '0') +
      parseFloat(laborCost || '0') +
      parseFloat(irrigationCost || '0');
    return total;
  };

  const calculateRevenue = () => {
    const yieldAmount = parseFloat(expectedYield || '0');
    const price = parseFloat(marketPrice || '0');
    return yieldAmount * price;
  };

  const calculateProfit = () => {
    return calculateRevenue() - calculateTotalCost();
  };

  const calculateProfitPercentage = () => {
    const totalCost = calculateTotalCost();
    if (totalCost === 0) return 0;
    return (calculateProfit() / totalCost) * 100;
  };

  const handleCalculate = () => {
    if (!landArea || !expectedYield || !marketPrice) {
      Alert.alert('Error', 'Please fill in essential fields (Land Area, Expected Yield, Market Price)');
      return;
    }

    const totalCost = calculateTotalCost();
    const revenue = calculateRevenue();
    const profit = calculateProfit();
    const profitPercentage = calculateProfitPercentage();

    Alert.alert(
      'Calculation Results',
      `Total Cost: ₹${totalCost.toFixed(2)}\nExpected Revenue: ₹${revenue.toFixed(2)}\nExpected Profit: ₹${profit.toFixed(2)}\nProfit Margin: ${profitPercentage.toFixed(1)}%`,
      [{text: 'OK'}]
    );
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    keyboardType: 'default' | 'numeric' = 'default'
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{i18n.t('calculator')}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Crop Selection</Text>
          <View style={styles.cropSelector}>
            {crops.map(crop => (
              <TouchableOpacity
                key={crop.id}
                style={[
                  styles.cropButton,
                  cropType === crop.id && styles.selectedCrop,
                ]}
                onPress={() => setCropType(crop.id)}>
                <Icon
                  name={crop.icon}
                  size={24}
                  color={cropType === crop.id ? 'white' : '#2E7D32'}
                />
                <Text
                  style={[
                    styles.cropButtonText,
                    cropType === crop.id && styles.selectedCropText,
                  ]}>
                  {crop.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Land Details</Text>
          {renderInput(
            'Land Area (acres)',
            landArea,
            setLandArea,
            'Enter land area in acres',
            'numeric'
          )}
          {renderInput(
            'Expected Yield (quintals)',
            expectedYield,
            setExpectedYield,
            'Expected crop yield in quintals',
            'numeric'
          )}
          {renderInput(
            'Market Price (₹/quintal)',
            marketPrice,
            setMarketPrice,
            'Expected market price per quintal',
            'numeric'
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cost Inputs</Text>
          {renderInput(
            'Seed Cost (₹)',
            seedCost,
            setSeedCost,
            'Cost of seeds',
            'numeric'
          )}
          {renderInput(
            'Fertilizer Cost (₹)',
            fertilizerCost,
            setFertilizerCost,
            'Cost of fertilizers',
            'numeric'
          )}
          {renderInput(
            'Labor Cost (₹)',
            laborCost,
            setLaborCost,
            'Labor expenses',
            'numeric'
          )}
          {renderInput(
            'Irrigation Cost (₹)',
            irrigationCost,
            setIrrigationCost,
            'Irrigation expenses',
            'numeric'
          )}
        </View>

        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Total Investment</Text>
            <Text style={styles.summaryValue}>₹{calculateTotalCost().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Expected Revenue</Text>
            <Text style={styles.summaryValue}>₹{calculateRevenue().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Expected Profit</Text>
            <Text
              style={[
                styles.summaryValue,
                calculateProfit() >= 0 ? styles.profitValue : styles.lossValue,
              ]}>
              ₹{calculateProfit().toFixed(2)}
            </Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Profit Margin</Text>
            <Text
              style={[
                styles.summaryValue,
                calculateProfitPercentage() >= 0 ? styles.profitValue : styles.lossValue,
              ]}>
              {calculateProfitPercentage().toFixed(1)}%
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
          <Icon name="calculate" size={24} color="white" />
          <Text style={styles.calculateButtonText}>Calculate Profit</Text>
        </TouchableOpacity>

        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>Farming Tips</Text>
          <Text style={styles.tipText}>
            • Always consider weather conditions in yield estimation{'\n'}
            • Include labor costs for sowing, harvesting, and transportation{'\n'}
            • Market prices fluctuate - stay updated with local mandi rates{'\n'}
            • Consider crop rotation for better soil health
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  cropSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cropButton: {
    width: '48%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#2E7D32',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 10,
    flexDirection: 'row',
  },
  selectedCrop: {
    backgroundColor: '#2E7D32',
  },
  cropButtonText: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
    marginLeft: 8,
  },
  selectedCropText: {
    color: 'white',
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  summarySection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryCard: {
    alignItems: 'center',
    marginBottom: 15,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  profitValue: {
    color: '#4CAF50',
  },
  lossValue: {
    color: '#F44336',
  },
  calculateButton: {
    backgroundColor: '#2E7D32',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  tipsSection: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    padding: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default Calculator;
