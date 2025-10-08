// Script para probar la conexión con Supabase
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://epcmnnnsuknmophzittu.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwY21ubm5zdWtubW9waHppdHR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MzIwMTUsImV4cCI6MjA3NTUwODAxNX0.d11VGQncKh6NK_0m3wrvjGIOcDeRK7ptCdy_Y9tITEY';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testDatabaseConnection() {
  console.log('🔍 Probando conexión con la base de datos...');
  console.log('URL:', supabaseUrl);
  console.log('Key (primeros 20 chars):', supabaseKey.substring(0, 20) + '...');
  
  try {
    // 1. Probar conexión básica
    console.log('\n1️⃣ Probando conexión básica...');
    const { data: testData, error: testError } = await supabase
      .from('covid_tests')
      .select('count')
      .limit(1);
    
    if (testError) {
      console.log('❌ Error de conexión:', testError.message);
      
      if (testError.message.includes('relation "covid_tests" does not exist')) {
        console.log('\n💡 La tabla covid_tests no existe.');
        console.log('📋 Necesitas ejecutar el script SQL en Supabase:');
        console.log('   1. Ve a tu proyecto Supabase → SQL Editor');
        console.log('   2. Ejecuta el contenido del archivo supabase-setup.sql');
        return false;
      }
      
      if (testError.message.includes('permission denied')) {
        console.log('\n💡 Error de permisos. Verifica las políticas RLS en Supabase.');
        return false;
      }
      
      return false;
    }
    
    console.log('✅ Conexión básica exitosa!');
    console.log('📊 Datos de prueba:', testData);
    
    // 2. Probar inserción de datos de prueba
    console.log('\n2️⃣ Probando inserción de datos...');
    const testRecord = {
      user_id: 'test-' + Date.now(),
      question_1: true,
      question_2: true,
      question_3: false,
      question_4: true,
      diagnosis: 'Test de conexión'
    };
    
    const { data: insertData, error: insertError } = await supabase
      .from('covid_tests')
      .insert([testRecord])
      .select();
    
    if (insertError) {
      console.log('❌ Error al insertar:', insertError.message);
      return false;
    }
    
    console.log('✅ Inserción exitosa!');
    console.log('📊 Registro insertado:', insertData);
    
    // 3. Probar consulta de datos
    console.log('\n3️⃣ Probando consulta de datos...');
    const { data: queryData, error: queryError } = await supabase
      .from('covid_tests')
      .select('*')
      .eq('user_id', testRecord.user_id);
    
    if (queryError) {
      console.log('❌ Error al consultar:', queryError.message);
      return false;
    }
    
    console.log('✅ Consulta exitosa!');
    console.log('📊 Datos consultados:', queryData);
    
    // 4. Limpiar datos de prueba
    console.log('\n4️⃣ Limpiando datos de prueba...');
    const { error: deleteError } = await supabase
      .from('covid_tests')
      .delete()
      .eq('user_id', testRecord.user_id);
    
    if (deleteError) {
      console.log('⚠️ Error al limpiar datos de prueba:', deleteError.message);
    } else {
      console.log('✅ Datos de prueba eliminados');
    }
    
    console.log('\n🎉 ¡Todas las pruebas de conexión pasaron exitosamente!');
    console.log('✅ La aplicación está lista para usar.');
    return true;
    
  } catch (err) {
    console.log('❌ Error inesperado:', err.message);
    return false;
  }
}

testDatabaseConnection();
