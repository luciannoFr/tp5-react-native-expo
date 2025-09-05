import React, { forwardRef, useImperativeHandle } from 'react';
import { CameraView } from 'expo-camera';

const BarcodeScanner = forwardRef((props: any, ref) => {
  useImperativeHandle(ref, () => ({
    takePicture: () => {},
  }));

  return (
    <CameraView
      {...props}
      barcodeScannerSettings={{
        barcodeTypes: ['qr', 'ean13', 'upc_a', 'code128'], 
      }}
      onBarcodeScanned={props.onBarcodeScanned}
    />
  );
});

export default BarcodeScanner;