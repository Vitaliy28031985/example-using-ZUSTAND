import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font
} from '@react-pdf/renderer';
import { Table, TR, TH, TD } from '@ag-media/react-pdf-table';

Font.register({
  family: 'Roboto',
  fonts: [
    {
      src: '/fonts/Roboto-Regular.ttf',
      fontWeight: 'normal',
    },
   
  ],
});

const styles = StyleSheet.create({
 
  page: {
    padding: 48,
    fontFamily: 'Roboto',
    fontSize: 11,
    lineHeight: 1.6,
   
    color: '#3f3f46',
  },

  viewContainer: {
    marginBottom: 40,
    alignItems: 'flex-end',
  },
  
  viewElementContainer: {
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
    gap: 5,
  
  },
  elementTitle: {
    fontSize: 13,
    fontWeight: 'bold',
  },

  addressRow: {
  flexDirection: 'row',
   justifyContent: 'center',
  gap: 10,
  alignItems: 'center',
   marginBottom: 20,
    marginTop: 20,
  },
  addressTitle: {
   fontSize: 15,
  },
  address: {
   fontSize: 12,
  },

  article: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#18181b',
    marginTop: 20,
    paddingBottom: 16,
},
 
  title: {
    fontSize: 15,
    textAlign: 'center',
    color: '#18181b',
    marginTop: 20,
    paddingBottom: 16,
      
  },
  
  
  table: {
  borderWidth: 1,
  borderColor: '#737373',
  borderRadius: 8,
  overflow: 'hidden',
  marginBottom: 20,
},
SerialNumber: {
   width: '100%',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 10,
},
Title: {
  width: '100%',
  padding: 5,
   fontFamily: 'Roboto',
   fontSize: 10,
},
Unit: {
   width: '100%',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 10,
},
Number: {
   width: '100%',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 10,
},
Price: {
   width: '100%',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 10,
},
Sum: {
   width: '100%',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontSize: 10,
  },
  TotalText: {
  width: '100%',
  padding: 5,
  fontFamily: 'Roboto',
  fontSize: 10,
  color: '#fff',
  backgroundColor: 'rgb(105, 112, 119)',
},

  TotalNumber: {
  width: '100%',
  padding: 5,
  textAlign: 'center',
  fontFamily: 'Roboto',
  fontSize: 10,
  color: '#fff',
  backgroundColor: 'rgb(105, 112, 119)',
  },
  totalRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginBottom: 20,
  },
  
  red: {
  fontSize: 11,
  color: 'rgb(185, 28, 28)',
  },
  green: {
  fontSize: 11,
  color: '#16a34a',
},

 amber: {
  fontSize: 11,
  color: '#92400e',
  },
 addressRow: {
  flexDirection: 'row',
   justifyContent: 'center',
  gap: 10,
  alignItems: 'center',
   marginBottom: 20,
    marginTop: 20,
  },
  addressTitle: {
   fontSize: 15,
  },
  address: {
   fontSize: 12,
  },
});

const MyDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>

      <View style={styles.viewContainer}>
        <View style={styles.viewElementContainer}>
          <Text style={styles.elementTitle}>Виконавець:</Text>
          <Text>Вітaлій Піддубчак</Text>
        </View>
         <View style={styles.viewElementContainer}>
          <Text style={styles.elementTitle}>Телефон:</Text>
          <Text>+38 (097) 543-29-99</Text>
        </View>
         <View style={styles.viewElementContainer}>
          <Text style={styles.elementTitle}>E-mail:</Text>
          <Text>vitaliyfront@gmail.com</Text>
       </View>
      </View>

      <Text style={styles.article}>КОШТОРИС</Text>
      
      <View style={styles.addressRow}>
        <Text style={styles.addressTitle}>Адреса об’єкту:</Text>
        <Text style={styles.address}>вул. Шевченка, 32</Text>
      </View>

<View wrap={false}>

      <Text style={styles.title}>Кімната</Text>
    
<Table  style={styles.table} weightings={[0.08, 0.42, 0.10, 0.10, 0.15, 0.15]}>
  <TH>
  <TD weighting={0.08}>
    <Text style={styles.SerialNumber}>№ з/п.</Text>
  </TD>

  <TD weighting={0.42}>
    <Text style={styles.Title}>Назва</Text>
  </TD>

  <TD weighting={0.10}>
    <Text style={styles.Unit}>Одиниця</Text>
  </TD>

  <TD weighting={0.10}>
    <Text style={styles.Number}>Кількість</Text>
  </TD>

  <TD weighting={0.15}>
    <Text style={styles.Price}>Ціна в грн.</Text>
  </TD>

  <TD weighting={0.15}>
    <Text style={styles.Sum}>Сума в грн.</Text>
  </TD>
</TH>

  <TR>
          <TD weighting={0.08}>
            <Text style={styles.SerialNumber}>1</Text>
          </TD>
         <TD weighting={0.42}>
          <Text style={styles.Title}>Штукатурка стін, підготовка поверхні, нанесення штукатурного розчину та вирівнювання стін</Text>
         </TD>
          <TD weighting={0.10}>
            <Text style={styles.Unit}>м.кв</Text> 
          </TD>
          <TD weighting={0.10}>
            <Text style={styles.Number}>35</Text>
          </TD>
          <TD weighting={0.15}>
            <Text style={styles.Price}>246.5</Text>
          </TD>
          <TD weighting={0.15}>
            <Text style={styles.Sum}>8627.5</Text>
          </TD>
  </TR>
        <TR>
          <TD weighting={0.85}>
           <Text style={styles.TotalText}>Всьго:</Text> </TD>
          
          <TD weighting={0.15}>
            <Text style={styles.TotalNumber}>8627.5</Text>
          </TD>
        </TR>
      </Table>
      
      </View>
      
 
      
      
      
<View style={styles.totalRow}>
        <Text  style={styles.red}>Загальна сума:</Text>
        
  <Text  style={styles.red}>58525</Text>
      </View>
      
  <View style={styles.totalRow}>
  <Text style={styles.green}>Знижка:</Text>
  <Text style={styles.green}>
    789
  </Text>
</View>
        
  <View style={styles.totalRow}>
  <Text style={styles.green}>Аванс:</Text>
  <Text style={styles.green}>
    67890
  </Text>
</View>

<View style={styles.totalRow}>
  <Text style={styles.amber}>Витрачено на матеріали:</Text>
  <Text style={styles.amber}>
    5678
  </Text>
</View>

<View style={styles.totalRow}>
  <Text  >До сплати:</Text>
  <Text >
    12000
  </Text>
</View>
    
    </Page>


  </Document>
);

export default MyDocument;