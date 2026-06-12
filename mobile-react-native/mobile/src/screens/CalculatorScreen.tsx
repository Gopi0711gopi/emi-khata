import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, TextInput, Button, Paragraph, SegmentedButtons } from 'react-native-paper';

type CalculatorMode = 'emi' | 'loan' | 'installments';

export default function CalculatorScreen() {
  const [mode, setMode] = useState<CalculatorMode>('emi');
  const [loanAmount, setLoanAmount] = useState('');
  const [emiAmount, setEmiAmount] = useState('');
  const [installments, setInstallments] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    let calculatedResult: number;
    
    switch (mode) {
      case 'emi':
        const loan = parseFloat(loanAmount);
        const numInstallments = parseInt(installments);
        if (loan > 0 && numInstallments > 0) {
          calculatedResult = Math.ceil(loan / numInstallments);
          setResult(calculatedResult);
          setEmiAmount(calculatedResult.toString());
        }
        break;
        
      case 'loan':
        const emi = parseFloat(emiAmount);
        const numInst = parseInt(installments);
        if (emi > 0 && numInst > 0) {
          calculatedResult = emi * numInst;
          setResult(calculatedResult);
          setLoanAmount(calculatedResult.toString());
        }
        break;
        
      case 'installments':
        const loanAmt = parseFloat(loanAmount);
        const emiAmt = parseFloat(emiAmount);
        if (loanAmt > 0 && emiAmt > 0) {
          calculatedResult = Math.ceil(loanAmt / emiAmt);
          setResult(calculatedResult);
          setInstallments(calculatedResult.toString());
        }
        break;
    }
  };

  const clear = () => {
    setLoanAmount('');
    setEmiAmount('');
    setInstallments('');
    setResult(null);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>EMI Calculator</Title>
          
          <SegmentedButtons
            value={mode}
            onValueChange={(value) => setMode(value as CalculatorMode)}
            buttons={[
              { value: 'emi', label: 'Calculate EMI' },
              { value: 'loan', label: 'Calculate Loan' },
              { value: 'installments', label: 'Calculate Installments' },
            ]}
            style={styles.segmentedButtons}
          />

          <View style={styles.inputContainer}>
            <TextInput
              label="Loan Amount (₹)"
              value={loanAmount}
              onChangeText={setLoanAmount}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
              disabled={mode === 'loan'}
            />

            <TextInput
              label="EMI Amount (₹)"
              value={emiAmount}
              onChangeText={setEmiAmount}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
              disabled={mode === 'emi'}
            />

            <TextInput
              label="Number of Installments"
              value={installments}
              onChangeText={setInstallments}
              keyboardType="numeric"
              mode="outlined"
              style={styles.input}
              disabled={mode === 'installments'}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Button mode="contained" onPress={calculate} style={styles.button}>
              Calculate
            </Button>
            <Button mode="outlined" onPress={clear} style={styles.button}>
              Clear
            </Button>
          </View>

          {result !== null && (
            <Card style={styles.resultCard}>
              <Card.Content>
                <Title style={styles.resultTitle}>Result</Title>
                <Paragraph style={styles.resultValue}>
                  {mode === 'installments' 
                    ? `${result} installments`
                    : formatCurrency(result)
                  }
                </Paragraph>
              </Card.Content>
            </Card>
          )}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  card: {
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  segmentedButtons: {
    marginBottom: 20,
  },
  inputContainer: {
    gap: 16,
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  button: {
    flex: 1,
  },
  resultCard: {
    backgroundColor: '#E3F2FD',
  },
  resultTitle: {
    color: '#1976D2',
    textAlign: 'center',
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1976D2',
    textAlign: 'center',
  },
});
