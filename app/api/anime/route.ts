import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get('page') || '1';
  
  try {
    const response = await axios.get(`${process.env.ANIME_LIST_API_URL}?page=${page}`);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error fetching anime data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch anime data' },
      { status: 500 }
    );
  }
}
