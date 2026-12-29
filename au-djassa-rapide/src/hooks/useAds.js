import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const PAGE_SIZE = 8

export function useAds(params) {
  const [ads, setAds] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const page = Number(params.get('page') || 1)

  useEffect(() => {
    async function load() {
      setLoading(true)
      let query = supabase
        .from('ads')
        .select('*, ad_photos(url, position), profiles(name, whatsapp, call_number)', { count: 'exact' })
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1)

      const q = params.get('q')
      if (q) query = query.or('title.ilike.%' + q + '%,location.ilike.%' + q + '%')
      if (params.get('marque')) query = query.eq('brand', params.get('marque'))
      if (params.get('stockage')) query = query.eq('storage', params.get('stockage'))
      if (params.get('etat')) query = query.eq('condition', params.get('etat'))
      if (params.get('min')) query = query.gte('price', params.get('min'))
      if (params.get('max')) query = query.lte('price', params.get('max'))
      if (params.get('lieu')) query = query.ilike('location', '%' + params.get('lieu') + '%')

      const { data, count } = await query
      setAds(data || [])
      setTotal(count || 0)
      setLoading(false)
    }
    load()
  }, [params.toString()])

  return { ads, loading, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}