import FavoritesListComponent from '@/components/(main)/favorites/favorites_list_component'
import PageHeading from '@/components/shared/headings/page_heading_component_h1'

const FvoritesSection = () => {
  return (
    <section>
        {/* Seçilmişlər səhifəsinin başlığı */}
        <PageHeading title="Seçilmişlər" className='mb-6'/>

        {/* Seçilmiş məhsulların kart şəklində siyahısı */}
        <FavoritesListComponent/>
    </section>
  )
}

export default FvoritesSection