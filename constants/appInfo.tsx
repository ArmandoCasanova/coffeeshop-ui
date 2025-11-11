import React from 'react';
import { Icon } from '@/constants/images';

export type ModalType = 'help' | 'terms' | 'report';

export type ModalConfig = {
  title: string;
  iconType: 'help' | 'info' | 'report';
  type: 'info' | 'form';
  buttonText?: string;
  content?: {
    text?: string;
    email?: string;
    sections?: Array<{
      title: string;
      content: string;
    }>;
  };
  form?: {
    placeholder: string;
    submitText: string;
    cancelText: string;
  };
};

export const APP_INFO: Record<ModalType, ModalConfig> = {
  help: {
    title: 'Ayuda y Soporte',
    iconType: 'help',
    type: 'info',
    buttonText: 'Entendido',
    content: {
      text: '¿Necesitas ayuda? Nuestro equipo de soporte está disponible para asistirte. Contáctanos en:',
      email: 'soporte@coffeeshop.com',
    },
  },
  terms: {
    title: 'Términos y Políticas',
    iconType: 'info',
    type: 'info',
    buttonText: 'Cerrar',
    content: {
      sections: [
        {
          title: '1. Aceptación de los Términos',
          content: 'Al utilizar nuestra aplicación, aceptas cumplir con estos términos y condiciones. Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestros servicios.',
        },
        {
          title: '2. Política de Privacidad',
          content: 'Nos comprometemos a proteger tu información personal. Recopilamos datos necesarios para mejorar tu experiencia y procesar tus pedidos de manera segura.',
        },
        {
          title: '3. Uso del Servicio',
          content: 'El servicio debe utilizarse únicamente para fines legales. No está permitido usar la aplicación de manera que pueda dañar, deshabilitar o afectar negativamente a otros usuarios.',
        },
        {
          title: '4. Pagos y Reembolsos',
          content: 'Todos los pagos se procesan de forma segura. Las políticas de reembolso se aplican según las circunstancias específicas de cada pedido.',
        },
      ],
    },
  },
  report: {
    title: 'Reportar un Problema',
    iconType: 'report',
    type: 'form',
    content: {
      text: 'Lamentamos los inconvenientes. Por favor, describe tu problema.',
    },
    form: {
      placeholder: 'Escribe los detalles aquí...',
      submitText: 'Enviar Reporte',
      cancelText: 'Cancelar',
    },
  },
};
