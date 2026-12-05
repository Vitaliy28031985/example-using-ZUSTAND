import { PDFDownloadLink, PDFViewer, BlobProvider  } from '@react-pdf/renderer';
import MyDocument from './components/MyDocument';
import XCELComponents from './XcelComponent';

export default function PDFComponent () {
    return (
        <div>
               <div>
          <PDFDownloadLink
        document={<MyDocument />}
        fileName="my-document.pdf"
        className='button'
      >
        {({ loading }) =>
          loading ? 'Генерація PDF...' : 'Завантажити PDF'
        }
        </PDFDownloadLink> 
        

<BlobProvider document={<MyDocument />}>
  {({ blob, loading }) => (
    <button
      disabled={loading || !blob}
      onClick={async () => {
        if (!blob) return;

        const file = new File(
          [blob],
          'koshtorys.pdf',
          { type: 'application/pdf' }
        );

        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Кошторис',
          });
        } else {
          alert('Поширення файлів не підтримується цим браузером');
        }
      }}
    >
      {loading ? 'Генерація PDF...' : 'Надіслати кошторис'}
    </button>
  )}
          </BlobProvider>
          <XCELComponents/>
      </div>
   

      <PDFViewer
      style={{
    width: '100%',
    height: '100vh',
    border: 'none',
  }}
      >
    <MyDocument />
      </PDFViewer>
        </div>
    )
}