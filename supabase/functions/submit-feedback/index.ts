import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { pin, branch, semester, feedbackData } = await req.json();

    const { data: student } = await supabase
      .from('students')
      .select('*')
      .eq('pin', pin)
      .maybeSingle();

    if (!student) {
      return new Response(
        JSON.stringify({ error: 'Student not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (student.submitted) {
      return new Response(
        JSON.stringify({ error: 'Feedback already submitted' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const { error: feedbackError } = await supabase
      .from('feedback')
      .insert({
        pin,
        branch,
        semester,
        feedback_data: feedbackData,
      });

    if (feedbackError) {
      return new Response(
        JSON.stringify({ error: 'Failed to submit feedback' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const { error: updateError } = await supabase
      .from('students')
      .update({ submitted: true, submitted_at: new Date().toISOString() })
      .eq('pin', pin);

    if (updateError) {
      return new Response(
        JSON.stringify({ error: 'Failed to update student status' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Feedback submitted successfully' }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});