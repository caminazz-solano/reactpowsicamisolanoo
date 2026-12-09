export const whatsappUrl = 'https://wa.me/59171764894'

export const openingHours = {
  weekdays: {
    label: 'Lun-Vie',
    hours: '9:00 - 19:00',
    appointmentTimes: ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00'],
  },
  weekends: {
    label: 'Sábados y domingos',
    hours: '9:00 - 14:00',
    appointmentTimes: ['09:00', '10:30', '12:00'],
  },
}

export function getAppointmentTimesForDate(date) {
  const parsedDate = date ? new Date(`${date}T12:00:00`) : null
  const day = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.getDay() : -1
  const isWeekend = day === 0 || day === 6
  return (isWeekend ? openingHours.weekends : openingHours.weekdays).appointmentTimes
}

export const services = [
  {
    category: 'Chequeo',
    title: 'Consulta veterinaria',
    description: 'Revision general, diagnostico y recomendaciones claras para casa.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRO9NunruGqcoY9fy7enxf83-sLIKYTpvhOq-nFK04ETIkQKe2Q051CZUWPRmaU-bp2Pu9A_K993aJdrVSOUmdNbJ9lWC9NCSqEmBAysj-u37g2LGRG6WLxwaKvabCJLIJ1iaX2EmMB7gMq9uhYhnhVEfyAVgls8pCGdluycU-HWG2JqZrPw9QPtlaClZ1-1bkpaPJg_xaaqEfKLmvjKz8JWrIA8LGgE4kSerV6s9DPBJfC98PzwztsQ',
  },
  {
    category: 'Calendario',
    title: 'Vacunacion',
    description: 'Esquemas, refuerzos y alertas visuales para no perder fechas.',
    image: 'https://i.pinimg.com/736x/42/1d/6e/421d6e5f15fc1e715a6c1fd6dac99a15.jpg',
  },
  {
    category: 'Spa',
    title: 'Bano y peluqueria',
    description: 'Corte, limpieza, oidos y cuidado del pelaje con estilo POWSI.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5y6UBOreXmgyQFGDzSy8maGwBTG911ZC6fhV3sv_R2xY0vX0vUHu3SKIYjx9dxjfD8YxtPwzWaCNvXFe2uVzWGnBpmbe9kd7grotH8qFOFxeQdtuOc6VlCl6GoHaUK9piMBl1CV-JKp_2lJBmVdbWGm-_g6lyDyroeGMaQzT5YfyF1_3ZA9qPhW1kXY5CoFuRWZQBPHwa8q-A61UJtTweXrD-Hf3NDYy2mGY0rKUcJZxcRx2ehogT2g',
  },
  {
    category: 'Cuidado',
    title: 'Esterilizacion',
    description: 'Campanas responsables con guia pre y post operatoria.',
    image: 'https://i.pinimg.com/236x/3f/56/66/3f56666490505becdad3de56cd6c072e.jpg',
  },
  {
    category: 'Control',
    title: 'Tratamientos',
    description: 'Seguimiento de recetas, controles y evolucion del paciente.',
    image: 'https://i.pinimg.com/736x/30/16/8b/30168ba5bfe755a8ff3ab11703996c1a.jpg',
  },
  {
    category: 'Urgente',
    title: 'Emergencias',
    description: 'Contacto rapido, orientacion inicial y atencion prioritaria.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuwOZjhlfm-ysDwuC3dbUN7H-edb6pIcUJnQvI--_cIh8o1cA_ko9I89pXhWSrbK1tRWEp1yR-uIdxz0oqHyGo4u6GGnnlTSlu9wtJCXCRU1PFpHlpRNJdSqkWw_zCU2eZ4zyNgIul5e6Jq0A6Dgivol3ktB9UuEi7FA1hDv3OwFafeB7cvgL6KK4Y16JLmv4Ny_MI61C_4c3QRfY5vZLc78-MiihEvbTQExurpdG3O4g2uTkhMg1fDA',
  },
]

export const promotions = [
  {
    badge: '-20%',
    title: 'Vacunacion',
    description: 'Esquemas, refuerzos y alertas visuales para no perder fechas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEJ8twAg9F4F6W-iPqe4i9Cgirfi6xRqKv_j0PVWsq2XWHhGs5kWmUdXbVqlG4odW0WRDG_Pv9MWcQaJKe2aEAMofFcEr3zm1GPYcuj95KalfYIBUlb7-5eDSnyYcqwIodS7I5ZYDdRdTPU3wbuXaW_GMonDzr0mNkfcnjM7nQf-EGX6X4Ur_3r3PQGdqLtVDMDopv5wobNJahgbNJcTRE8nMdClK-TE2-HLZU9e9PkNOwnMYbtiF8Cg',
    button: 'Consultar',
    variant: 'primary',
  },
  {
    badge: '2x1',
    title: 'Bano + pelu',
    description: 'Combo de cuidado completo para pelajes felices.',
    image: 'https://i.pinimg.com/736x/5a/0f/ab/5a0fab363d4f43e173701d86e7da4d90.jpg',
    button: 'Reservar',
    variant: 'yellow',
    service: 'Bano y peluqueria',
  },
  {
    badge: 'Mes',
    title: 'Esterilizacion',
    description: 'Campana responsable para esterilización con cita y seguimiento post.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChSd7aINDo-0ApzR4rEwmTgqym202HxjvdzhqXvCkGFQqkh3kzxqDAZpDXDMIk4-hKP5Bf4jntJ8mfiyhWVMxRimBDfLoe-oiL5M_5Bu-C08GPRKjiZ8uBh40iDiAJf95G9lSSMBnlrLuRhckMln7M0aSRZLYOYdXAU5vdOEWXsPNDgNzkTrv4dP_BWXwZxtNjJS87LBP7hODJcc-LkUdSNlNM4LowbnaZwQjLOX46mIWP1DNMQtu2Cw',
    button: 'Consultar',
    variant: 'primary',
    service: 'Esterilizacion',
  },
  {
    badge: 'Kit',
    title: 'Primera visita',
    description: 'Consulta inicial con sorpresa y ficha medica digital.',
    image: 'https://i.pinimg.com/736x/92/20/9e/92209e6237ede3ffe71630b92f60a5b1.jpg',
    button: 'Lo quiero',
    variant: 'mint',
    service: 'Consulta veterinaria',
  },
]

export const aboutImages = [
  {
    alt: 'Doctora con gatito',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDVny2skN-43szBoD-cO-2zstPV-TgLm2eVdWXXeLO-x-VS1ftOYCayspVJWttvhYhFWfoWEUHcB5x1dbVTp9E0789WQOUzWOyE8zWBX8FZ7az8X9vzE8aBaijNL8OXTXDE7o1WB4-0l_dQkQJ5N6Vx4E7ne1Rye_6_VaCCzTriUmEokEogI30rcW4wz4jXYU0sKrwaex8kKLM8OoYtYUv5iGcpQz4bASD-nCcPxxG1j1Cn975DxgyeKg',
  },
  {
    alt: 'Recepcion veterinaria',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5tsRvbz2UdrQz9JhUH7F_RP8mml0YGFrGOYBPitklQBib0PdjB_gSCPlunah9Rc0tfxBTVPbY_X0U8m30nbTm3OL203QeeFUMUNasTZH_N2kftXv5enfpnxyXU4uCt1cscUpH1tq2PxTPfvKxZAj-Pmo5uuEiXg85Xdvoe4pBkRVj8OKAK5KqmDJ5DUKlP1-lsJsor94A3B2cX8dDKHaVPdO-bvvzlbHHfaxLK-oWySWp9r7ICXVSLQ',
  },
  {
    alt: 'Veterinario con perro',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_QygeHNHqCaCivpGsVanVZjlic2Umtgjlp1CORif-fjU1sBhEGj1wvvDfnE4gIdebs0YUlHLbF1usAIipgXTVqH3kXI75O0hmi3IPzEYg-eZ2wVlJZvbreIGIliYjG6g-ygJwCxRdjlN5_aGqP6fDRn_YxGWbxuPWkHeD8m04VT2JoPQhfjeW8qY5RqhqHtanSAcousLN6SnIOZlxecr64FiTFxjCtWhUm3Ib242gShaWYjPzDuKNzQ',
  },
]

export const defaultPetImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6np5ClXnP6Ci9JDaIbsmDKpGyFzprQX0_Y3U_7i6cxFkk60MA59AC7p1Arp3EbjSC-D4OiT5WOr-RoKM92ytZxyFV0LWOk84czM81P2iARy7umjG_DNAaP2Dp5o8DfigcVmJZComIs4_3-Q9z8XTqFqCz-UOjWLq3nznVOZ1ORUze0XLo9LyiCckb1XBgtP7-vlzeZpoBc6_Q8PvRKKH_JuW_DCHzNBI8sNfbCETv1B12Vb5DKtIQiA'
