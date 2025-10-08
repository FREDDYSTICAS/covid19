// Script simple para probar conexión con Supabase
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://epcmnnnsuknmophzittu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwY21ubm5zdWtubW9waHppdHR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MzIwMTUsImV4cCI6MjA3NTUwODAxNX0.d11VGQncKh6NK_0m3wrvjGIOcDeRK7ptCdy_Y9tITEY';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabase() {
  console.log('🔍 Probando conexión con Supabase...');
  console.log('URL:', supabaseUrl);
  console.log('Key (primeros 20 chars):', supabaseKey.substring(0, 20) + '...');
  
  try {
    // Probar una consulta simple
    const { data, error } = await supabase
      .from('covid_tests')
      .select('count')
      .limit(1);
    
    if (error) {
      console.log('❌ Error:', error.message);
      if (error.message.includes('relation "covid_tests" does not exist')) {
        console.log('💡 La tabla covid_tests no existe. Necesitas ejecutar el script SQL en Supabase.');
      }
    } else {
      console.log('✅ Conexión exitosa!');
      console.log('📊 Datos:', data);
    }
  } catch (err) {
    console.log('❌ Error inesperado:', err.message);
  }
}

testSupabase();
