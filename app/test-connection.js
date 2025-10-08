// Script de prueba para verificar conexión con Supabase
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://epcmnnnsuknmophzittu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwY21ubm5zdWtubW9waHppdHR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MzIwMTUsImV4cCI6MjA3NTUwODAxNX0.d11VGQncKh6NK_0m3wrvjGIOcDeRK7ptCdy_Y9tITEY';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  try {
    console.log('🔍 Probando conexión con Supabase...');
    
    // Probar conexión básica
    const { data, error } = await supabase
      .from('covid_tests')
      .select('count')
      .limit(1);
    
    if (error) {
      console.error('❌ Error de conexión:', error.message);
      return false;
    }
    
    console.log('✅ Conexión exitosa con Supabase');
    console.log('📊 Datos de prueba:', data);
    return true;
    
  } catch (err) {
    console.error('❌ Error inesperado:', err.message);
    return false;
  }
}

testConnection();
