import React, { useState, useMemo } from 'react';
import { Search, Phone, ShoppingCart, X, Trash2, Menu, ChevronRight, Tag, Heart, Star } from 'lucide-react';

// --- CONFIGURACIÓN ---
const WHATSAPP_NUM = "5491134484077";
const AUMENTO = 1.10; // 10% de recargo aplicado automáticamente

// --- BASE DE DATOS EXTENDIDA ---
// Formato: [ "Nombre del Producto", "Categoría", Precio_Lista_Original, "Marca" ]
const RAW_DATA = [
  // --- ALIMENTOS: LÍNEA ECONÓMICA / MEDIA ---
  ["Maintenance Criadores Adulto x 22kg", "Alimentos", 22300, "Maintenance"],
  ["Maintenance Criadores Cachorro x 15kg", "Alimentos", 18200, "Maintenance"],
  ["Maintenance Criadores Gato x 15kg", "Alimentos", 24800, "Maintenance"],
  ["Maintenance High Pro Cordero x 20kg", "Alimentos", 30600, "Maintenance"],
  ["Infinity Adulto x 20kg", "Alimentos", 30600, "Infinity"],
  ["Infinity Cachorro x 21kg", "Alimentos", 35000, "Infinity"],
  ["Infinity Gato x 10kg", "Alimentos", 19700, "Infinity"],
  ["Bonelo Adulto Carne x 20kg", "Alimentos", 28600, "Bonelo"],
  ["Bonelo Gato Adulto x 15kg", "Alimentos", 34100, "Bonelo"],
  ["Bonzo Perro Adulto x 21kg", "Alimentos", 24800, "Bonzo"],
  ["9 Lives Carne x 15kg", "Alimentos", 34000, "9 Lives"],
  ["9 Lives Pescado x 15kg", "Alimentos", 34000, "9 Lives"],
  ["Gran Campeon Tradicional x 21kg", "Alimentos", 24000, "Gran Campeon"],
  ["Pacha Perro Adulto x 22kg", "Alimentos", 21700, "Pacha"],
  ["Rosco Perro Carne x 15kg", "Alimentos", 15000, "Rosco"],
  ["Estampa Plus Perro Adulto x 20kg", "Alimentos", 34700, "Estampa"],
  ["Can Club Adulto x 20kg", "Alimentos", 15500, "Can Club"],
  ["Dr Perrot x 20kg", "Alimentos", 19300, "Dr Perrot"],
  ["Patriota Pollo x 15kg", "Alimentos", 12500, "Patriota"],
  ["Dogtor Perro Ad x 20kg", "Alimentos", 15700, "Dogtor"],
  ["Zimpi Perro x 25kg", "Alimentos", 16000, "Zimpi"],
  ["Zimpi Gato x 15kg", "Alimentos", 19000, "Zimpi"],
  ["Vagoneta Perro Adulto x 20kg", "Alimentos", 22700, "Vagoneta"],
  ["Catpro Gato Adulto x 15kg", "Alimentos", 55300, "Catpro"],
  ["Catpro Gato Kitten x 7.5kg", "Alimentos", 31000, "Catpro"],
  ["Catpro Castrados x 15kg", "Alimentos", 57200, "Catpro"],
  ["Dogpro Adulto x 20kg", "Alimentos", 43000, "Dogpro"],
  ["Dogpro Cachorros x 15kg", "Alimentos", 40400, "Dogpro"],
  ["Dogpro Adulto Derma Care x 15kg", "Alimentos", 52700, "Dogpro"],

  // --- ALIMENTOS: CLÁSICOS ---
  ["Agility Gato x 10kg", "Alimentos", 45900, "Agility"],
  ["Agility Perro x 20kg", "Alimentos", 48100, "Agility"],
  ["Agility Cachorro x 20kg", "Alimentos", 55500, "Agility"],
  ["Kongo Cachorro x 21kg", "Alimentos", 28400, "Kongo"],
  ["Kongo Adulto x 21kg", "Alimentos", 23700, "Kongo"],
  ["Kongo Gold Adulto x 21kg", "Alimentos", 33300, "Kongo"],
  ["Old Prince Cordero x 15kg", "Alimentos", 54700, "Old Prince"],
  ["Old Prince Equilibrium x 20kg", "Alimentos", 48000, "Old Prince"],
  ["Voraz Perro x 20kg", "Alimentos", 15700, "Voraz"],
  ["Voraz Gato x 10kg", "Alimentos", 14700, "Voraz"],
  ["Biopet Adulto x 20kg", "Alimentos", 21000, "Biopet"],
  ["Raza Perro Carne x 20kg", "Alimentos", 25200, "Raza"],
  ["Raza Gato Pescado x 10kg", "Alimentos", 21000, "Raza"],
  ["Sabrositos Mix Gato x 20kg", "Alimentos", 35800, "Sabrositos"],
  ["Sabrositos Mix Perro x 22kg", "Alimentos", 26100, "Sabrositos"],
  ["Provet Perro Adulto x 20kg", "Alimentos", 20200, "Provet"],
  ["Cat Chow Pescado x 15kg", "Alimentos", 61800, "Cat Chow"],
  ["Dog Chow Adulto x 20kg", "Alimentos", 43700, "Dog Chow"],
  ["Dogui Carne x 21kg", "Alimentos", 33000, "Dogui"],
  ["Gati Carne x 15kg", "Alimentos", 34700, "Gati"],
  ["Pedigree Adulto x 21kg", "Alimentos", 47000, "Pedigree"],
  ["Whiskas Carne x 10kg", "Alimentos", 37000, "Whiskas"],
  ["Matute Gato x 15kg", "Alimentos", 19000, "Matute"],
  ["Nutribon Plus Perro x 20kg", "Alimentos", 18800, "Nutribon"],
  ["Cooperacion Perro x 20kg", "Alimentos", 25300, "Cooperacion"],
  ["Sieger Criadores x 20kg", "Alimentos", 67100, "Sieger"],
  ["Maxxium Adulto x 20kg", "Alimentos", 56300, "Maxxium"],
  ["Eukanuba Adulto Medium x 15kg", "Alimentos", 50300, "Eukanuba"],
  ["Eukanuba Puppy Medium x 15kg", "Alimentos", 50400, "Eukanuba"],

  // --- ALIMENTOS: ROYAL CANIN ---
  ["Royal Canin Fit 32 x 15kg", "Alimentos", 130600, "Royal Canin"],
  ["Royal Canin Fit 32 x 7.5kg", "Alimentos", 77100, "Royal Canin"],
  ["Royal Canin Fit 32 x 3kg", "Alimentos", 35600, "Royal Canin"],
  ["Royal Canin Kitten x 7.5kg", "Alimentos", 76600, "Royal Canin"],
  ["Royal Canin Gastrointestinal Perro 10kg", "Alimentos", 73400, "Royal Canin"],
  ["Royal Canin Hipoallergenic Perro 10kg", "Alimentos", 87600, "Royal Canin"],
  ["Royal Canin Urinary Perro 10kg", "Alimentos", 89000, "Royal Canin"],
  ["Royal Canin Urinary Gato S/O 7.5kg", "Alimentos", 83100, "Royal Canin"],
  ["Royal Canin Mini Adulto x 15kg", "Alimentos", 95000, "Royal Canin"],
  ["Royal Canin Mini Adulto x 7.5kg", "Alimentos", 57200, "Royal Canin"],
  ["Royal Canin Mini Puppy x 15kg", "Alimentos", 98000, "Royal Canin"],
  ["Royal Canin Medium Adulto x 15kg", "Alimentos", 90000, "Royal Canin"],
  ["Royal Canin Maxi Adulto x 15kg", "Alimentos", 90000, "Royal Canin"],
  ["Royal Canin Dermacomfort Medium 10kg", "Alimentos", 70000, "Royal Canin"],
  ["Royal Canin Hepatic Perro 10kg", "Alimentos", 82400, "Royal Canin"],
  ["Royal Canin Renal Perro 10kg", "Alimentos", 74800, "Royal Canin"],
  ["Royal Canin Bulldog Frances x 7.5kg", "Alimentos", 58000, "Royal Canin"],
  ["Royal Canin Yorkshire x 3kg", "Alimentos", 29600, "Royal Canin"],
  ["Royal Canin Caniche (Poodle) x 7.5kg", "Alimentos", 58700, "Royal Canin"],
  ["Royal Canin Weight Care Gato x 7.5kg", "Alimentos", 94700, "Royal Canin"],
  ["Royal Canin Exigent Gato x 15kg", "Alimentos", 130000, "Royal Canin"],

  // --- ALIMENTOS: PROPLAN & EXCELLENT & VITAL CAN ---
  ["ProPlan Adulto x 15kg", "Alimentos", 83100, "ProPlan"],
  ["ProPlan Puppy x 15kg", "Alimentos", 93300, "ProPlan"],
  ["ProPlan Gato Adulto x 7.5kg", "Alimentos", 77400, "ProPlan"],
  ["Excellent Gato x 15kg", "Alimentos", 90000, "Excellent"],
  ["Excellent Gato x 7.5kg", "Alimentos", 46700, "Excellent"],
  ["Excellent Perro Adulto x 20kg", "Alimentos", 46500, "Excellent"],
  ["Vital Balanced Perro Adulto M/G x 20kg", "Alimentos", 50300, "Vital Can"],
  ["Vital Balanced Gato Adulto x 15kg", "Alimentos", 77400, "Vital Can"],
  ["Hop! Gato Adulto x 15kg", "Alimentos", 25000, "Vital Can"],
  ["Belcan Perro x 22kg", "Alimentos", 22700, "Vital Can"],

  // --- FARMACIA ---
  ["Bravecto 2 a 4.5 kg", "Farmacia", 25800, "Bravecto"],
  ["Bravecto 4.5 a 10 kg", "Farmacia", 27000, "Bravecto"],
  ["Bravecto 10 a 20 kg", "Farmacia", 38000, "Bravecto"],
  ["Bravecto 20 a 40 kg", "Farmacia", 41300, "Bravecto"],
  ["Bravecto 40 a 56 kg", "Farmacia", 45000, "Bravecto"],
  ["Bravecto Gato", "Farmacia", 32500, "Bravecto"],
  ["Power Ultra Pipeta 2-4kg", "Farmacia", 2100, "Power"],
  ["Power Ultra Pipeta 10-20kg", "Farmacia", 2600, "Power"],
  ["Power Ultra Pipeta 20-40kg", "Farmacia", 3500, "Power"],
  ["Power Ultra Pipeta 40-60kg", "Farmacia", 4300, "Power"],
  ["Collar TEA Perros Medianos", "Farmacia", 8400, "TEA"],
  ["Collar TEA Perros Grandes", "Farmacia", 8600, "TEA"],
  ["Simparica 10-20kg", "Farmacia", 15800, "Simparica"],
  ["Simparica 20-40kg", "Farmacia", 18600, "Simparica"],
  ["Nexgard 10-25kg", "Farmacia", 17900, "Nexgard"],
  ["Nexgard 25-50kg", "Farmacia", 21200, "Nexgard"],
  ["Nexgard Spectra 15-30kg", "Farmacia", 22500, "Nexgard"],
  ["Total Full CG 15ml", "Farmacia", 5500, "Holliday"],
  ["Apoquel 16mg x 20", "Farmacia", 33600, "Apoquel"],
  ["Gerioox x 30 comp", "Farmacia", 31500, "Gerioox"],
  ["Artrin x 30 comp", "Farmacia", 18400, "Artrin"],
  ["Dominal Max Gato +4kg", "Farmacia", 3100, "Dominal"],
  ["Fiprobit Pipeta Gato", "Farmacia", 2500, "Fiprobit"],
  ["Hectopar Pipeta Perro XL", "Farmacia", 1800, "Hectopar"],
  ["Frontline Spray x 100ml", "Farmacia", 17000, "Frontline"],

  // --- ACCESORIOS & VARIOS ---
  ["Piedras Sanitarias 15kg", "Accesorios", 8300, "Piedras"],
  ["Piedra Absorsol 3.6kg", "Accesorios", 16000, "Piedras"],
  ["Piedra Perfumada Lavanda", "Accesorios", 24000, "Piedras"],
  ["Piedra Kon Katt x 4.6kg", "Accesorios", 5500, "Piedras"],
  ["Collar N° 1", "Accesorios", 2760, "Collares"],
  ["Collar N° 3", "Accesorios", 5220, "Collares"],
  ["Correa Paseo", "Accesorios", 2760, "Correas"],
  ["Arnes con Correa N° 1", "Accesorios", 4700, "Arneses"],
  ["Cadena Ahorque 3mm", "Accesorios", 6400, "Cadenas"],
  ["Palitos Golosina x 200u", "Accesorios", 5500, "Golosinas"],
  ["Orejas Medianas x 10u", "Accesorios", 4500, "Golosinas"],
  ["Huesos 9/10 x u", "Accesorios", 2650, "Golosinas"],
  ["Pedigree Dentastix Raza Peq", "Accesorios", 12800, "Pedigree"],
  ["Pedigree Biscrok x 500gr", "Accesorios", 18700, "Pedigree"],
  ["Shampoo Osspret Tradicional", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Medicado", "Accesorios", 6700, "Osspret"],
  ["Bandeja Sanitaria Grande", "Accesorios", 5200, "Bandejas"],
  ["Colchoneta 70x70 Antidesgarro", "Accesorios", 11000, "Camas"],
  ["Polar Liso Talle 1", "Accesorios", 1200, "Ropa"],
  ["Polar Liso Talle 5", "Accesorios", 2500, "Ropa"],
  ["Polar Liso Talle 10", "Accesorios", 4200, "Ropa"],
  ["Viruta Prensada x 10u", "Accesorios", 14200, "Viruta"],

  // --- ALIMENTOS: CEREALES Y AVES ---
  ["Alpiste x 10kg", "Alimentos", 18900, "Cereales"],
  ["Arroz Partido x 30kg", "Alimentos", 17400, "Cereales"],
  ["Girasol Confitero x 20kg", "Alimentos", 19500, "Cereales"],
  ["Mezcla Canario x 10kg", "Alimentos", 17600, "Cereales"],
  ["Mezcla Cardenal x 10kg", "Alimentos", 7200, "Cereales"],
  ["Alimento Conejo x 25kg", "Alimentos", 14600, "Cereales"],
  ["Alimento Ponedora x 25kg", "Alimentos", 15000, "Cereales"],

  // --- ALIMENTOS: ROYAL CANIN ESPECÍFICOS ---
  ["Royal Canin Bulldog Frances Adulto x 3kg", "Alimentos", 28300, "Royal Canin"],
  ["Royal Canin Bulldog Frances Junior x 3kg", "Alimentos", 34000, "Royal Canin"],
  ["Royal Canin Chihuahua Adulto x 1kg", "Alimentos", 10500, "Royal Canin"],
  ["Royal Canin Dachshund (Salchicha) x 3kg", "Alimentos", 29300, "Royal Canin"],
  ["Royal Canin Jack Russel Adulto x 3kg", "Alimentos", 31300, "Royal Canin"],
  ["Royal Canin Mini Poodle x 1kg", "Alimentos", 10300, "Royal Canin"],
  ["Royal Canin Schnauzer Adulto x 3kg", "Alimentos", 32000, "Royal Canin"],
  ["Royal Canin Persian x 1.5kg", "Alimentos", 24900, "Royal Canin"],
  ["Royal Canin Cardiac Perro x 2kg", "Alimentos", 23300, "Royal Canin"],
  ["Royal Canin Diabetic Perro x 2kg", "Alimentos", 27300, "Royal Canin"],
  ["Royal Canin Diabetic Gato x 1.5kg", "Alimentos", 27300, "Royal Canin"],
  ["Royal Canin Recovery Lata x 195gr", "Alimentos", 4300, "Royal Canin"],
  ["Royal Canin Hepatic Gato x 1.5kg", "Alimentos", 23300, "Royal Canin"],
  ["Royal Canin Renal Gato x 2kg", "Alimentos", 27500, "Royal Canin"],
  ["Royal Canin Satiety Perro x 15kg", "Alimentos", 103100, "Royal Canin"],
  ["Royal Canin Sensible Gato x 1.5kg", "Alimentos", 21500, "Royal Canin"],
  ["Royal Canin Sterilised Medium x 7.5kg", "Alimentos", 71300, "Royal Canin"],
  ["Royal Canin Urinary Gato x 1.5kg", "Alimentos", 24200, "Royal Canin"],
  ["Royal Canin Performance Gato x 7.5kg", "Alimentos", 45500, "Royal Canin"],
  ["Royal Canin Indoor Gato x 1.5kg", "Alimentos", 21200, "Royal Canin"],
  ["Royal Canin Hairball Gato x 1.5kg", "Alimentos", 23500, "Royal Canin"],

  // --- ALIMENTOS: VITAL CAN Y OTROS PREMIUM ---
  ["Vital Balanced Gato Control PH x 7.5kg", "Alimentos", 49900, "Vital Can"],
  ["Vital Balanced Gato Control Peso x 7.5kg", "Alimentos", 45000, "Vital Can"],
  ["Vital Balanced Perro Control Peso x 20kg", "Alimentos", 63200, "Vital Can"],
  ["Vital Balanced Perro Cerdo x 15kg", "Alimentos", 51000, "Vital Can"],
  ["Vital Complete Gato Adulto x 15kg", "Alimentos", 48000, "Vital Can"],
  ["Vital Premium Perro R/Peq x 20kg", "Alimentos", 33700, "Vital Can"],
  ["Hop! Gato Kitten x 7.5kg", "Alimentos", 13400, "Vital Can"],
  ["Belcan Safety Pack x 24kg", "Alimentos", 23100, "Vital Can"],
  ["Belcat Safety Pack x 24kg", "Alimentos", 37700, "Vital Can"],
  ["Old Prince Cordero Gato x 7.5kg", "Alimentos", 48800, "Old Prince"],
  ["Old Prince Equilibrium Cachorro S x 7.5kg", "Alimentos", 24700, "Old Prince"],
  ["Old Prince Premium Cordero x 15kg", "Alimentos", 46900, "Old Prince"],
  ["Old Prince Premium Gato Kitten x 7.5kg", "Alimentos", 28200, "Old Prince"],
  ["ProPlan Adulto R/Peq x 7.5kg", "Alimentos", 58700, "ProPlan"],
  ["ProPlan Adulto Light R/Peq x 7.5kg", "Alimentos", 65200, "ProPlan"],
  ["ProPlan Adulto Small x 12kg", "Alimentos", 69800, "ProPlan"],
  ["ProPlan Gato Adulto x 15kg", "Alimentos", 129800, "ProPlan"],
  ["ProPlan Gato Urinary x 15kg", "Alimentos", 146700, "ProPlan"],
  ["Eukanuba Adulto R/Grandes x 15kg", "Alimentos", 50000, "Eukanuba"],
  ["Eukanuba Senior Mediano x 15kg", "Alimentos", 53400, "Eukanuba"],
  ["Eukanuba Weight Control x 3kg", "Alimentos", 16900, "Eukanuba"],
  ["Eukanuba Gato Kitten x 7.5kg", "Alimentos", 45100, "Eukanuba"],
  ["Excellent Gato 3kg", "Alimentos", 24200, "Excellent"],
  ["Excellent Gato Urinary 15kg", "Alimentos", 100000, "Excellent"],
  ["Excellent Perro Skin Care 15kg", "Alimentos", 56900, "Excellent"],
  ["Excellent Perro Senior 15kg", "Alimentos", 57800, "Excellent"],
  ["Excellent Perro Pollo 3kg", "Alimentos", 15100, "Excellent"],
  ["Iams Cat Adulto x 15kg", "Alimentos", 99000, "Iams"],

  // --- ALIMENTOS: LÍNEA ECONÓMICA VARIOS ---
  ["Voraz Cachorro x 15kg", "Alimentos", 16400, "Voraz"],
  ["Voraz Gatitos x 15kg", "Alimentos", 25000, "Voraz"],
  ["Biopet Adulto Cordero x 20kg", "Alimentos", 24200, "Biopet"],
  ["Cooperacion Gato Pollo x 10kg", "Alimentos", 19300, "Cooperacion"],
  ["Nutribon Plus Cachorro x 15kg", "Alimentos", 18900, "Nutribon"],
  ["Nutribon Plus Perro R/Peq x 20kg", "Alimentos", 24000, "Nutribon"],
  ["Nutribon XQ Gato Urinary x 8kg", "Alimentos", 19000, "Nutribon"],
  ["9 Lives Gatitos x 8kg", "Alimentos", 23700, "9 Lives"],
  ["Infinity Adulto R/Chicas x 15kg", "Alimentos", 23400, "Infinity"],
  ["Infinity Gatitos x 10kg", "Alimentos", 22700, "Infinity"],
  ["Pedigree Senior x 8kg", "Alimentos", 20100, "Pedigree"],
  ["Pedigree Vegetales x 21kg", "Alimentos", 48800, "Pedigree"],
  ["Raza Gato Castrado x 10kg", "Alimentos", 25800, "Raza"],
  ["Raza Gato Pescado x 15kg", "Alimentos", 29700, "Raza"],
  ["Raza Perro Cachorro x 15kg", "Alimentos", 22800, "Raza"],
  ["Raza Razas Pequeñas x 15kg", "Alimentos", 20800, "Raza"],
  ["Provet Balance Total Cachorro x 15kg", "Alimentos", 17900, "Provet"],
  ["Provet Gato Urinary Care x 7.5kg", "Alimentos", 27500, "Provet"],
  ["Bonelo Cachorro x 15kg", "Alimentos", 23600, "Bonelo"],
  ["Cat Chow Pescado x 18kg (15+3)", "Alimentos", 65500, "Cat Chow"],
  ["Dog Chow Adulto R/Peq x 20kg", "Alimentos", 46100, "Dog Chow"],
  ["Dog Chow Cachorro R/Peq x 21kg", "Alimentos", 52300, "Dog Chow"],
  ["Dog Selection Hipoalergenico x 15kg", "Alimentos", 30600, "Dog Selection"],
  ["Gran Campeon Maintenance x 21kg", "Alimentos", 23600, "Gran Campeon"],
  ["Pacha Gato Pescado x 10kg", "Alimentos", 21400, "Pacha"],
  ["Rosco Gato Cocktail x 10kg", "Alimentos", 17600, "Rosco"],
  ["Tiernitos Cachorro x 22kg", "Alimentos", 29100, "Tiernitos"],
  ["Catlike Gato Adulto x 15kg", "Alimentos", 44800, "Catlike"],
  ["Canactive Adulto x 20kg", "Alimentos", 33500, "Canactive"],
  ["Vonpet Adulto Premium x 20kg", "Alimentos", 20400, "Vonpet"],
  ["Turbocan x 20kg", "Alimentos", 12200, "Turbocan"],
  ["Profesional Vet Urinary Gato x 7.5kg", "Alimentos", 32500, "Profesional Vet"],

  // --- FARMACIA: COMPRIMIDOS Y TALCOS ---
  ["Meltra Gold Hasta 20kg", "Farmacia", 2400, "Meltra"],
  ["Meltra Spot On Gato 4-8kg", "Farmacia", 5300, "Meltra"],
  ["Simparica 5mg (1-2.5kg)", "Farmacia", 10600, "Simparica"],
  ["Simparica 120mg (40-60kg)", "Farmacia", 22100, "Simparica"],
  ["Talco Kil PG 100gr", "Farmacia", 6100, "Kil"],
  ["Talco Elmer 100gr", "Farmacia", 2500, "Elmer"],
  ["Nexgard 2-5kg", "Farmacia", 12500, "Nexgard"],
  ["Nexgard Spectra 2-3.5kg", "Farmacia", 14500, "Nexgard"],
  ["Nexgard Spectra 3.6-7.5kg", "Farmacia", 15600, "Nexgard"],
  ["Nexgard Spectra 30-60kg", "Farmacia", 26800, "Nexgard"],
  ["Bactrovet Aerosol Curabichera", "Farmacia", 10000, "Bactrovet"],
  ["Serenex Felinos 42ml", "Farmacia", 20300, "Serenex"],
  ["Ivomec Inyectable 50ml", "Farmacia", 19000, "Ivomec"],
  ["Dominal Max Gato -4kg", "Farmacia", 2800, "Dominal"],
  ["Fiprobit Bit Trio 2-4.5kg", "Farmacia", 10100, "Fiprobit"],
  ["Fiprobit Bit Trio 10-20kg", "Farmacia", 13700, "Fiprobit"],
  ["Fiprobit Pipeta Gato -4kg", "Farmacia", 1800, "Fiprobit"],
  ["Hectopar Pipeta Perro 2-10kg", "Farmacia", 1700, "Hectopar"],
  ["Acedan Gotas (Tranquilizante)", "Farmacia", 2500, "Acedan"],
  ["Ecthol 5 x 70ml", "Farmacia", 4000, "Ecthol"],
  ["Hormiguicida Myrmex 100gr", "Accesorios", 1900, "Jardin"],

  // --- ACCESORIOS: ROPA, HUESOS, BANDEJAS ---
  ["Collar N° 2", "Accesorios", 3480, "Collares"],
  ["Collar N° 4", "Accesorios", 5880, "Collares"],
  ["Arnes Con Correa N° 3", "Accesorios", 6300, "Arneses"],
  ["Arnes Con Correa N° 5", "Accesorios", 10000, "Arneses"],
  ["Cadena Ahorque 4mm", "Accesorios", 7500, "Cadenas"],
  ["Orejas Chicas x 10u", "Accesorios", 3800, "Golosinas"],
  ["Orejas Grandes x 10u", "Accesorios", 5100, "Golosinas"],
  ["Huesos 3/4 x u", "Accesorios", 580, "Golosinas"],
  ["Huesos 5/6 x u", "Accesorios", 1000, "Golosinas"],
  ["Huesos 7/8 x u", "Accesorios", 1820, "Golosinas"],
  ["Bocaditos Golocan x 100gr", "Accesorios", 1200, "Golosinas"],
  ["Pedigree Lata Paté 340gr", "Alimentos", 2700, "Pedigree"],
  ["Whiskas Lata Paté 340gr", "Alimentos", 2700, "Whiskas"],
  ["Shampoo Osspret Enjuague", "Accesorios", 7200, "Osspret"],
  ["Shampoo Osspret Pelo Blanco", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Pelo Negro", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Cachorro", "Accesorios", 6700, "Osspret"],
  ["Ropa Polar Liso Talle 2", "Accesorios", 1500, "Ropa"],
  ["Ropa Polar Liso Talle 3", "Accesorios", 1900, "Ropa"],
  ["Ropa Polar Liso Talle 8", "Accesorios", 3500, "Ropa"],
  ["Ropa Polar Liso Talle 12", "Accesorios", 4900, "Ropa"],
  ["Bandeja Sanitaria Chica", "Accesorios", 2700, "Bandejas"],
  ["Bandeja Sanitaria Mediana", "Accesorios", 3100, "Bandejas"],
  ["Bandeja Kit Sanitario", "Accesorios", 4100, "Bandejas"],
  ["Shulet N° 1", "Accesorios", 2200, "Shulet"],
  ["Shulet N° 2", "Accesorios", 3600, "Shulet"],

  // --- ALIMENTOS: ROYAL CANIN VETERINARY / RAZAS ---
  ["Royal Canin Ageing +12 Gato x 2kg", "Alimentos", 32000, "Royal Canin"],
  ["Royal Canin Calm Canine x 2kg", "Alimentos", 21300, "Royal Canin"],
  ["Royal Canin Calm Gato x 2kg", "Alimentos", 30500, "Royal Canin"],
  ["Royal Canin Cardiac Perro x 10kg", "Alimentos", 85100, "Royal Canin"],
  ["Royal Canin Giant Adulto x 15kg", "Alimentos", 94400, "Royal Canin"],
  ["Royal Canin Giant Junior x 15kg", "Alimentos", 99900, "Royal Canin"],
  ["Royal Canin Indoor 7+ Gato x 1.5kg", "Alimentos", 22500, "Royal Canin"],
  ["Royal Canin Indoor 7+ Gato x 7.5kg", "Alimentos", 87700, "Royal Canin"],
  ["Royal Canin Light Weight Care Gato x 1.5kg", "Alimentos", 24300, "Royal Canin"],
  ["Royal Canin Light Weight Care Gato x 7.5kg", "Alimentos", 96100, "Royal Canin"],
  ["Royal Canin Maxi Adulto 5+ x 15kg", "Alimentos", 99900, "Royal Canin"],
  ["Royal Canin Maxi Adulto 8+ x 15kg", "Alimentos", 99900, "Royal Canin"],
  ["Royal Canin Medium Ageing 10+ x 15kg", "Alimentos", 108300, "Royal Canin"],
  ["Royal Canin Medium Starter x 3kg", "Alimentos", 29000, "Royal Canin"],
  ["Royal Canin Mini Adulto 8+ x 1kg", "Alimentos", 10300, "Royal Canin"],
  ["Royal Canin Mini Adulto 8+ x 3kg", "Alimentos", 29100, "Royal Canin"],
  ["Royal Canin Mini Ageing +12 x 1kg", "Alimentos", 10300, "Royal Canin"],
  ["Royal Canin Mini Ageing +12 x 3kg", "Alimentos", 29100, "Royal Canin"],
  ["Royal Canin Mini Indoor x 3kg", "Alimentos", 27600, "Royal Canin"],
  ["Royal Canin Mini Poodle Junior x 1kg", "Alimentos", 10700, "Royal Canin"],
  ["Royal Canin Mini Poodle Junior x 3kg", "Alimentos", 35000, "Royal Canin"],
  ["Royal Canin Mini Starter x 1kg", "Alimentos", 10600, "Royal Canin"],
  ["Royal Canin Mini Starter x 3kg", "Alimentos", 31200, "Royal Canin"],
  ["Royal Canin Mobility Support x 10kg", "Alimentos", 88800, "Royal Canin"],
  ["Royal Canin Mother & Babycat x 1.5kg", "Alimentos", 22500, "Royal Canin"],
  ["Royal Canin Renal Perro x 1.5kg", "Alimentos", 14900, "Royal Canin"],
  ["Royal Canin Satiety Gato x 1.5kg", "Alimentos", 20800, "Royal Canin"],
  ["Royal Canin Satiety Perro x 1.5kg", "Alimentos", 15100, "Royal Canin"],
  ["Royal Canin Sensible Gato x 7.5kg", "Alimentos", 80700, "Royal Canin"],
  ["Royal Canin Sterilised Maxi x 7.5kg", "Alimentos", 71300, "Royal Canin"],
  ["Royal Canin Urinary Care Gato x 7.5kg", "Alimentos", 85500, "Royal Canin"],
  ["Royal Canin Weight Care Maxi x 10kg", "Alimentos", 73800, "Royal Canin"],
  ["Royal Canin Weight Care Medium x 10kg", "Alimentos", 73800, "Royal Canin"],
  ["Royal Canin Weight Care Mini x 3kg", "Alimentos", 30900, "Royal Canin"],
  ["Royal Canin Weight Control Castrado x 3kg", "Alimentos", 42200, "Royal Canin"],
  ["Royal Canin Yorkshire Junior x 1kg", "Alimentos", 10200, "Royal Canin"],
  ["Royal Canin Yorkshire Junior x 3kg", "Alimentos", 33100, "Royal Canin"],
  ["Royal Canin X-Small Puppy x 1kg", "Alimentos", 11700, "Royal Canin"],

  // --- ALIMENTOS: PROPLAN / PERFORMANCE / OTROS ---
  ["Performance Adulto x 20kg", "Alimentos", 65500, "Performance"],
  ["Performance Puppy x 15kg", "Alimentos", 55700, "Performance"],
  ["Performance Weight Control x 15kg", "Alimentos", 51100, "Performance"],
  ["ProPlan Adulto AC/Mind R/Peq x 7.5kg", "Alimentos", 58700, "ProPlan"],
  ["ProPlan Adulto AC/Mind x 15kg", "Alimentos", 93000, "ProPlan"],
  ["ProPlan Adulto Red/Calories x 12kg", "Alimentos", 73700, "ProPlan"],
  ["ProPlan Puppy R/Chicas x 12kg", "Alimentos", 78700, "ProPlan"],
  ["Vital Balanced Perro Senior R/G x 15kg", "Alimentos", 45800, "Vital Can"],
  ["Vital Complete Perro Adulto Senior x 20kg", "Alimentos", 43200, "Vital Can"],
  ["Dogpro Adulto Senior x 15kg", "Alimentos", 40500, "Dogpro"],
  ["Dogpro Adulto Perro Mini x 7.5kg", "Alimentos", 26700, "Dogpro"],
  ["Gran Campeon Carne y Pollo x 21kg", "Alimentos", 24000, "Gran Campeon"],

  // --- FARMACIA: PIPETAS, TALCOS Y VARIADOS ---
  ["Nexgard Combo Gato 2.5-7.5kg", "Farmacia", 16400, "Nexgard"],
  ["Power Gold 2-4.5kg", "Farmacia", 7500, "Power"],
  ["Power Gold 4.5-10kg", "Farmacia", 7900, "Power"],
  ["Power Gold 10-20kg", "Farmacia", 10200, "Power"],
  ["Power Gold 20-40kg", "Farmacia", 11800, "Power"],
  ["Power Gold 40-56kg", "Farmacia", 13400, "Power"],
  ["Meltra Gold Hasta 60kg x 3", "Farmacia", 3700, "Meltra"],
  ["Meltra Spot On Gato -4kg", "Farmacia", 4800, "Meltra"],
  ["Total Full Perro 15ml", "Farmacia", 4200, "Holliday"],
  ["Bactrovet Aerosol x 250ml", "Farmacia", 26000, "Bactrovet"],
  ["Dominal Max Gato Hasta 4kg", "Farmacia", 2800, "Dominal"],
  ["Fiprobit Pipeta Gato +4kg", "Farmacia", 2000, "Fiprobit"],
  ["Fiprobit Pipeta Perro 2-10kg", "Farmacia", 1700, "Fiprobit"],
  ["Fiprobit Pipeta Perro 11-20kg", "Farmacia", 1800, "Fiprobit"],
  ["Fiprobit Pipeta Perro 21-40kg", "Farmacia", 2200, "Fiprobit"],
  ["Fiprobit Pipeta Perro +40kg", "Farmacia", 2400, "Fiprobit"],
  ["Hectopar Pipeta S", "Farmacia", 1800, "Hectopar"],
  ["Hectopar Pipeta M", "Farmacia", 1800, "Hectopar"],
  ["Hectopar Pipeta L", "Farmacia", 1800, "Hectopar"],
  ["Hectopar Pipeta XXL", "Farmacia", 1800, "Hectopar"],
  ["Hortal 60cm3", "Farmacia", 2400, "Hortal"],
  ["Hortal 120cm3", "Farmacia", 3600, "Hortal"],
  ["Hortal 250cm3", "Farmacia", 5500, "Hortal"],
  ["Ecthol 5 x 120ml", "Farmacia", 5700, "Ecthol"],
  ["A Otra Parte x 1 Litro", "Farmacia", 13000, "A Otra Parte"],
  ["A Otra Parte Concentrado x 600ml", "Farmacia", 11000, "A Otra Parte"],
  ["Hormiguicida Myrmex 200gr", "Accesorios", 3000, "Jardin"],
  ["Punta Oreja Elmer 5ml", "Farmacia", 2700, "Elmer"],
  ["Aprax Antiparasitario Interno", "Farmacia", 5400, "Aprax"],
  
  // --- PIEDRAS SANITARIAS Y ACCESORIOS ---
  ["Piedra Shulet N° 1", "Accesorios", 2200, "Shulet"],
  ["Piedra Shulet N° 2", "Accesorios", 3600, "Shulet"],
  ["Piedra Shulet N° 3", "Accesorios", 6500, "Shulet"],
  ["Piedra Aglomerante Vitalfun x 12kg", "Accesorios", 11300, "Vitalfun"],
  ["Piedra Alta Gama 6x3.6", "Accesorios", 18800, "Piedras"],
  ["Piedra Michi Feliz 6x1.8", "Accesorios", 6800, "Michi Feliz"],
  ["Piedra Perfumada Vainilla", "Accesorios", 24000, "Piedras"],
  ["Piedra Perfumada M. Campo", "Accesorios", 24000, "Piedras"],
  ["Piedras Onlycat Aglutinantes 5x4", "Accesorios", 19600, "Onlycat"],
  ["Piedra Roquitas x 20kg", "Accesorios", 8000, "Roquitas"],
  ["Piedra Roquitas 9x1.8kg", "Accesorios", 9000, "Roquitas"],
  ["Piedritas Sanitarias x 25kg", "Accesorios", 10000, "Generico"],
  
  // --- SHAMPOO Y ROPA ---
  ["Shampoo Osspret 2en1 (Amarillo)", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Cachorro (Naranja)", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Medicado (Rojo)", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Pelo Negro", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Pelo Blanco (Violeta)", "Accesorios", 6700, "Osspret"],
  ["Ropa Polar Talle 4", "Accesorios", 2200, "Ropa"],
  ["Ropa Polar Talle 6", "Accesorios", 2900, "Ropa"],
  ["Ropa Polar Talle 7", "Accesorios", 3300, "Ropa"],
  ["Ropa Polar Talle 9", "Accesorios", 3800, "Ropa"],
  ["Ropa Polar Talle 11", "Accesorios", 4600, "Ropa"],
  
  // --- GOLOSINAS Y VARIOS ---
  ["Pedigree Dentastix Grandes x 10u", "Accesorios", 22200, "Pedigree"],
  ["Pedigree Dentastix R/Medianas x 8u", "Accesorios", 23100, "Pedigree"],
  ["Whiskas Snack Carne 40gr", "Accesorios", 15700, "Whiskas"],
  ["Whiskas Snack Salmon 40gr", "Accesorios", 15700, "Whiskas"],
  ["Viruta Prensada x 10u", "Accesorios", 14200, "Viruta"],

  // --- ALIMENTOS: HÚMEDOS / SOBRES / LATAS ---
  ["Royal Canin Pouch Intense Beauty x 85gr", "Alimentos", 2600, "Royal Canin"],
  ["Royal Canin Pouch Kitten x 85gr", "Alimentos", 2600, "Royal Canin"],
  ["Royal Canin Pouch Instinctive x 85gr", "Alimentos", 2600, "Royal Canin"],
  ["Royal Canin Pouch Urinary Feline x 85gr", "Alimentos", 3100, "Royal Canin"],
  ["Royal Canin Pouch Renal Feline x 85gr", "Alimentos", 3100, "Royal Canin"],
  ["Royal Canin Pouch Gastrointestinal x 85gr", "Alimentos", 3100, "Royal Canin"],
  ["Royal Canin Pouch Mini Adulto x 85gr", "Alimentos", 1900, "Royal Canin"],
  ["Royal Canin Pouch Ageing +12 x 85gr", "Alimentos", 2600, "Royal Canin"],
  ["Pedigree Pouch Carne x 100gr", "Alimentos", 950, "Pedigree"],
  ["Pedigree Pouch Pollo x 100gr", "Alimentos", 950, "Pedigree"],
  ["Pedigree Pouch Cachorro x 100gr", "Alimentos", 950, "Pedigree"],
  ["Pedigree Pouch Senior x 100gr", "Alimentos", 950, "Pedigree"],
  ["Whiskas Pouch Carne x 85gr", "Alimentos", 950, "Whiskas"],
  ["Whiskas Pouch Pollo x 85gr", "Alimentos", 950, "Whiskas"],
  ["Whiskas Pouch Salmon x 85gr", "Alimentos", 950, "Whiskas"],
  ["Whiskas Pouch Gatitos x 85gr", "Alimentos", 950, "Whiskas"],
  ["Whiskas Lata Surtida x 340gr", "Alimentos", 2700, "Whiskas"],

  // --- ALIMENTOS: ROYAL CANIN TAMAÑOS ESPECÍFICOS ---
  ["Royal Canin Fit 32 x 1.5kg", "Alimentos", 19700, "Royal Canin"],
  ["Royal Canin Kitten x 1.5kg", "Alimentos", 23000, "Royal Canin"],
  ["Royal Canin Exigent Savour x 1.5kg", "Alimentos", 23000, "Royal Canin"],
  ["Royal Canin Exigent Savour x 15kg", "Alimentos", 130000, "Royal Canin"],
  ["Royal Canin Sterilised x 1.5kg", "Alimentos", 21200, "Royal Canin"],
  ["Royal Canin Sterilised x 15kg", "Alimentos", 112800, "Royal Canin"],
  ["Royal Canin Mini Adulto x 1kg", "Alimentos", 9800, "Royal Canin"],
  ["Royal Canin Mini Puppy x 1kg", "Alimentos", 9800, "Royal Canin"],
  ["Royal Canin Medium Adulto x 3kg", "Alimentos", 25300, "Royal Canin"],
  ["Royal Canin Medium Puppy x 3kg", "Alimentos", 28300, "Royal Canin"],
  ["Royal Canin Maxi Adulto x 3kg", "Alimentos", 25300, "Royal Canin"],
  ["Royal Canin Maxi Puppy x 3kg", "Alimentos", 28300, "Royal Canin"],
  ["Royal Canin Dermacomfort Mini x 1kg", "Alimentos", 10800, "Royal Canin"],
  ["Royal Canin Dermacomfort Mini x 3kg", "Alimentos", 28400, "Royal Canin"],
  ["Royal Canin Poodle Adulto x 1kg", "Alimentos", 10300, "Royal Canin"],
  ["Royal Canin Poodle Adulto x 3kg", "Alimentos", 28500, "Royal Canin"],
  ["Royal Canin Yorkshire Adulto x 1kg", "Alimentos", 10200, "Royal Canin"],
  ["Royal Canin Maltese Adulto x 1.5kg", "Alimentos", 22500, "Royal Canin"], // Estimado
  ["Royal Canin Renal Perro x 10kg", "Alimentos", 74800, "Royal Canin"],
  ["Royal Canin Hepatic Perro x 1.5kg", "Alimentos", 16500, "Royal Canin"],
  ["Royal Canin Hypoallergenic Gato x 1.5kg", "Alimentos", 35600, "Royal Canin"],
  ["Royal Canin Gastrointestinal Gato x 2kg", "Alimentos", 30100, "Royal Canin"],

  // --- ALIMENTOS: VITAL CAN NATURAL RECIPE & COMPLETOS ---
  ["Vital Balanced Perro Natural Recipe Cordero x 15kg", "Alimentos", 52400, "Vital Can"],
  ["Vital Balanced Perro Natural Recipe Cerdo x 15kg", "Alimentos", 51000, "Vital Can"],
  ["Vital Balanced Perro Natural Recipe Pollo x 15kg", "Alimentos", 53900, "Vital Can"],
  ["Vital Balanced Perro Senior R/Peq x 7.5kg", "Alimentos", 42800, "Vital Can"], // Estimado
  ["Vital Complete Gato Urinary x 7.5kg", "Alimentos", 29400, "Vital Can"],
  ["Vital Complete Gato Kitten x 15kg", "Alimentos", 48800, "Vital Can"],
  ["Vital Premium Gato Adulto x 7.5kg", "Alimentos", 24500, "Vital Can"],
  ["Vital Premium Perro Adulto x 20kg", "Alimentos", 33100, "Vital Can"],
  ["Vital Premium Perro Cachorro x 20kg", "Alimentos", 38800, "Vital Can"],

  // --- ALIMENTOS: CEREALES ---
  ["Avena x 30kg", "Alimentos", 12700, "Cereales"],
  ["Maiz Entero x 30kg", "Alimentos", 12000, "Cereales"],
  ["Maiz Partido Fino x 24kg", "Alimentos", 11000, "Cereales"],
  ["Maiz Partido Grueso x 24kg", "Alimentos", 11000, "Cereales"],
  ["Mijo x 10kg", "Alimentos", 7700, "Cereales"],
  ["Mezcla de Gallina x 24kg", "Alimentos", 11000, "Cereales"],
  ["BB Iniciador x 25kg", "Alimentos", 16100, "Cereales"],
  ["Alimento Engorde x 25kg", "Alimentos", 14900, "Cereales"],

  // --- ALIMENTOS: MARCAS VARIAS ---
  ["Sabrositos Cachorro x 18kg", "Alimentos", 28600, "Sabrositos"],
  ["Raza Gato Carne/Pollo/Arroz x 10kg", "Alimentos", 21800, "Raza"],
  ["Raza Perro Mix Sabores x 21kg", "Alimentos", 26300, "Raza"],
  ["Infinity Gatitos x 10kg", "Alimentos", 22700, "Infinity"],
  ["Canina x 15kg", "Alimentos", 9500, "Canina"],
  ["Nutribon Plus Perro Criadores x 22kg", "Alimentos", 22500, "Nutribon"],
  ["Nutribon Plus Perro 21% x 20kg", "Alimentos", 18700, "Nutribon"],
  ["Provet Balance Ultra Pro x 20kg", "Alimentos", 27000, "Provet"],
  ["Provet Alta Performance x 20kg", "Alimentos", 39900, "Provet"],
  ["Provet Alta Performance MP x 15kg", "Alimentos", 32400, "Provet"],
  ["Cooperacion Perro Cachorro x 15kg", "Alimentos", 24700, "Cooperacion"],
  ["Old Prince Cordero Adulto S x 15kg", "Alimentos", 62100, "Old Prince"],
  ["Old Prince Equilibrium Gato x 7.5kg", "Alimentos", 36600, "Old Prince"],
  ["Old Prince Equilibrium Gato Urinary x 7.5kg", "Alimentos", 41400, "Old Prince"],

  // --- FARMACIA: COMPRIMIDOS POR PESO ---
  ["Power Comprimido 2-5kg", "Farmacia", 4400, "Power"],
  ["Power Comprimido 5-10kg", "Farmacia", 4900, "Power"],
  ["Power Comprimido 10-20kg", "Farmacia", 5400, "Power"],
  ["Power Comprimido 20-30kg", "Farmacia", 6800, "Power"],
  ["Power Comprimido 30-40kg", "Farmacia", 7900, "Power"],
  ["Simparica 10mg (2.5-5kg)", "Farmacia", 12000, "Simparica"],
  ["Simparica 20mg (5-10kg)", "Farmacia", 12400, "Simparica"],
  ["Simparica 40mg (10-20kg)", "Farmacia", 15800, "Simparica"],
  ["Simparica 80mg (20-40kg)", "Farmacia", 18600, "Simparica"],
  ["Nexgard 5-10kg", "Farmacia", 13700, "Nexgard"],
  ["Frontline Aerosol x 420ml", "Farmacia", 10000, "Frontline"],
  ["Frontline Spray x 250ml", "Farmacia", 26000, "Frontline"],

  // --- ACCESORIOS: ROPA Y VARIOS ---
  ["Ropa Polar Talle 1", "Accesorios", 1200, "Ropa"],
  ["Ropa Polar Talle 3", "Accesorios", 1900, "Ropa"],
  ["Ropa Polar Talle 5", "Accesorios", 2500, "Ropa"],
  ["Ropa Polar Talle 8", "Accesorios", 3500, "Ropa"],
  ["Ropa Polar Talle 10", "Accesorios", 4200, "Ropa"],
  ["Ropa Polar Talle 12", "Accesorios", 4900, "Ropa"],
  ["Collar N° 0", "Accesorios", 2760, "Collares"],
  ["Arnes Con Correa N° 1", "Accesorios", 4700, "Arneses"],
  ["Huesos 3/4 (Chicos)", "Accesorios", 580, "Golosinas"],
  ["Huesos 5/6 (Medianos)", "Accesorios", 1000, "Golosinas"],
  ["Huesos 7/8 (Grandes)", "Accesorios", 1820, "Golosinas"],
  ["Huesos 9/10 (Gigantes)", "Accesorios", 2650, "Golosinas"],
  ["Piedra Absorsol Baby 6x2", "Accesorios", 9400, "Piedras"],
  ["Piedra Absorsol 6x2 (Normal)", "Accesorios", 9400, "Piedras"],
  ["Piedra Alta Gama 6x3.6", "Accesorios", 18800, "Piedras"],
  ["Shampoo Osspret Doble Accion", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Enjuague Especial", "Accesorios", 7200, "Osspret"],

  // --- FALTANTES DETECTADOS (FINAL) ---
  ["Petting Perro Adulto x 15kg", "Alimentos", 19300, "Cooperacion"],
  ["Arroz Saborizado Premium x 15kg", "Alimentos", 13000, "Cereales"],
  ["Dog Selection Criadores Cachorro x 21kg", "Alimentos", 38300, "Dog Selection"],
  ["Collar TEA Perros Extra Grandes", "Alimentos", 8800, "TEA"],
  ["Power Gold Gatos", "Farmacia", 7900, "Power"],
  ["Power Metionina (Gatos)", "Farmacia", 5500, "Power"],
  ["Shampoo Osspret Citronela", "Accesorios", 6700, "Osspret"],
  ["Shampoo Osspret Algarrobo", "Accesorios", 6700, "Osspret"],
  ["Collar N° 5", "Accesorios", 5880, "Collares"],
  ["Cadena Ahorque 3mm", "Accesorios", 6400, "Cadenas"],
  ["Cadena Ahorque 4mm", "Accesorios", 7500, "Cadenas"],
];

// --- SISTEMA ---
const PRODUCTS = RAW_DATA.map((item, id) => ({
  id: id,
  name: item[0],
  category: item[1],
  price: Math.ceil(item[2] * AUMENTO), // Calculo del 10%
  brand: item[3]
}));

export default function MarcosPetShop() {
  const [term, setTerm] = useState('');
  const [cat, setCat] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Filtrado
  const filtered = useMemo(() => {
    const t = term.toLowerCase();
    return PRODUCTS.filter(p => 
      (cat === 'Todos' || p.category === cat) &&
      (p.name.toLowerCase().includes(t) || p.brand.toLowerCase().includes(t))
    );
  }, [term, cat]);

  // Carrito
  const add = (p) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === p.id);
      return exist 
        ? prev.map(i => i.id === p.id ? {...i, q: i.q + 1} : i)
        : [...prev, {...p, q: 1}];
    });
    setShowCart(true);
  };

  const remove = (id) => setCart(prev => prev.filter(i => i.id !== id));
  
  const total = cart.reduce((acc, i) => acc + (i.price * i.q), 0);

  const sendWs = () => {
    let msg = "*Hola Marcos' Pet Shop!* 👋\nQuiero pedir:\n\n";
    cart.forEach(i => msg += `• ${i.q}x ${i.name} ($${i.price * i.q})\n`);
    msg += `\n*Total: $${total.toLocaleString()}*`;
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans pb-24">
      {/* Header Expandido */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white sticky top-0 z-50 shadow-xl">
        {/* Usamos w-full y max-w-7xl para que se expanda en pantallas grandes */}
        <div className="w-full max-w-7xl mx-auto p-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
              Marcos'<span className="text-yellow-400">PetShop</span>
            </h1>
            <div className="flex items-center gap-1 text-blue-100 text-sm font-medium mt-1">
              <Heart size={14} className="text-red-400 fill-current" />
              <span>Cuidamos lo que más querés</span>
            </div>
          </div>
          
          <button 
            onClick={() => setShowCart(true)} 
            className="relative p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-200 border border-white/10"
          >
            <ShoppingCart size={28} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm border-2 border-indigo-700">
                {cart.reduce((a,c)=>a+c.q,0)}
              </span>
            )}
          </button>
        </div>
        
        {/* Buscador y Filtros */}
        <div className="w-full max-w-7xl mx-auto px-4 pb-6">
          <div className="relative group max-w-3xl">
            <input 
              type="text" 
              placeholder="¿Qué estás buscando hoy?" 
              className="w-full p-4 pl-12 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 shadow-lg border-0 transition-all font-medium"
              value={term}
              onChange={e => setTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={24}/>
          </div>
        </div>
      </div>

      {/* Categorías */}
      <div className="sticky top-[148px] z-40 bg-slate-50/95 backdrop-blur-md py-4 border-b border-gray-200 shadow-sm">
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="flex justify-start sm:justify-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {['Todos', 'Alimentos', 'Farmacia', 'Accesorios'].map(c => (
              <button 
                key={c} 
                onClick={() => setCat(c)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all transform active:scale-95 shadow-sm ${
                  cat === c 
                    ? 'bg-indigo-600 text-white shadow-indigo-200 ring-2 ring-indigo-600 ring-offset-2' 
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista Productos - Grid Responsiva */}
      <div className="w-full max-w-7xl mx-auto p-4">
        {/* Aquí está el cambio clave: grid-cols-1 para celular, grid-cols-2 tablet, grid-cols-3 o 4 para PC */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between hover:border-indigo-300 transition-all hover:shadow-lg group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-100 to-transparent rounded-bl-full -mr-12 -mt-12 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md tracking-wider border border-indigo-100">
                    {p.brand}
                  </span>
                  {p.category === 'Farmacia' && <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">Salud</span>}
                </div>
                <h3 className="font-bold text-gray-800 text-lg leading-tight mb-3 group-hover:text-indigo-700 transition-colors">
                  {p.name}
                </h3>
              </div>
              
              <div className="flex items-center justify-between mt-4 border-t border-gray-50 pt-4">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-medium">Precio final</span>
                  <p className="text-2xl font-black text-gray-900 tracking-tight">
                    ${p.price.toLocaleString()}
                  </p>
                </div>
                <button 
                  onClick={() => add(p)}
                  className="bg-indigo-50 text-indigo-600 p-3 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform active:scale-90 shadow-sm hover:shadow-md"
                >
                  <ShoppingCart size={24}/>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 mt-8 mx-auto max-w-2xl">
            <Search size={64} className="mx-auto mb-4 text-gray-200" />
            <p className="text-xl font-bold text-gray-800">No encontramos productos</p>
            <p className="text-gray-500 mt-2">Intenta buscar con otra palabra clave</p>
            <button onClick={() => {setTerm(''); setCat('Todos')}} className="mt-6 px-6 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-full hover:bg-indigo-200 transition-colors">
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>

      {/* Carrito Flotante (Drawer) */}
      {showCart && (
        <div className="fixed inset-0 z-[60] flex justify-end isolate">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={() => setShowCart(false)}/>
          <div className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-6 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white flex justify-between items-center shadow-lg">
              <div>
                <h2 className="font-bold text-2xl flex items-center gap-2">
                  <ShoppingCart size={24} className="text-yellow-400"/> Tu Pedido
                </h2>
                <p className="text-indigo-200 text-sm mt-1">{cart.length} productos seleccionados</p>
              </div>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-white/20 rounded-full transition-colors"><X size={24}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 p-8 text-center">
                  <div className="bg-white p-6 rounded-full shadow-sm mb-4">
                    <ShoppingCart size={48} className="text-indigo-100"/>
                  </div>
                  <p className="font-bold text-lg text-gray-600">Tu carrito está vacío</p>
                  <p className="text-sm mt-2">¡Agregá productos para comenzar!</p>
                  <button onClick={() => setShowCart(false)} className="mt-6 text-indigo-600 font-bold hover:underline">Volver a la tienda</button>
                </div>
              ) : (
                cart.map(i => (
                  <div key={i.id} className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-1 pr-4">
                      <p className="font-bold text-sm text-gray-800 line-clamp-2 leading-tight">{i.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-md">{i.q} un.</span>
                        <span className="text-xs text-gray-400">x ${i.price.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="font-black text-indigo-700 text-lg">${(i.price * i.q).toLocaleString()}</p>
                      <button onClick={() => remove(i.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-md">
                        <Trash2 size={18}/>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-10">
              <div className="flex justify-between items-end mb-6">
                <span className="text-gray-500 font-medium">Total Final</span>
                <span className="text-4xl font-black text-indigo-900 tracking-tight">${total.toLocaleString()}</span>
              </div>
              <button 
                onClick={sendWs}
                disabled={cart.length === 0}
                className="w-full bg-green-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/30 transition-all transform active:scale-[0.98] text-lg"
              >
                <Phone size={24}/> Confirmar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}