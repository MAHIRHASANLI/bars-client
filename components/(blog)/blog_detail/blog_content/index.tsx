import { NewsItem } from "@/types/links";
import BlogMetaComponent from "@/components/(blog)/blog_detail/blog_meta";

type Props = {
  blog: NewsItem;
};

const BlogContentComponent = ({ blog }: Props) => {
  return (
    <div className="min-w-0">
      <BlogMetaComponent blog={blog} />
      <h2 className="mt-3 text-2xl font-bold leading-tight wrap-break-word text-black sm:text-3xl lg:text-4xl">
        {blog.title}
      </h2>
      <div className="mt-6 space-y-5 text-base leading-8 text-gray-800 sm:text-lg">
        {blog.text.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, laudantium
      dicta voluptates eligendi praesentium distinctio nulla eveniet totam
      voluptatibus. Id dolore saepe laboriosam a unde beatae tempora dicta
      assumenda consequuntur expedita odit quae, nostrum dolor cumque delectus
      cum aspernatur quo totam distinctio? Voluptates aliquid adipisci saepe
      delectus reprehenderit, veritatis illo quis. Exercitationem nisi odit
      suscipit asperiores iure consequatur porro alias obcaecati dolore illo,
      rerum inventore ad? Omnis recusandae laudantium excepturi ipsa temporibus
      at enim mollitia. Laborum, laboriosam dolore minima consectetur sed
      exercitationem suscipit deleniti praesentium expedita assumenda inventore,
      ea laudantium quas natus similique aperiam obcaecati veniam iure? Officiis
      facere ex repellendus ullam temporibus sint, tenetur consequatur iusto
      quidem illo deleniti aut odio voluptatum beatae laudantium velit quas in
      culpa quaerat ratione quisquam eius voluptatibus! Nihil nisi harum
      perferendis autem sequi a obcaecati laudantium dolore, perspiciatis
      minima? Voluptatibus qui nulla sapiente, ratione vero inventore dicta unde
      nemo culpa, reprehenderit earum? Eveniet quam mollitia quo vel, blanditiis
      voluptatum obcaecati vitae itaque minima nostrum, quasi laborum excepturi
      tempore repudiandae animi commodi harum! Omnis, hic. Ipsum, voluptatum
      deserunt distinctio eligendi culpa perferendis officia facere, quae
      veritatis totam reprehenderit officiis aperiam necessitatibus, laudantium
      cumque nobis illo? Nemo minus impedit dignissimos eligendi, voluptatem
      aspernatur sed, et iure eius deleniti culpa? Voluptas earum nam error,
      harum beatae sapiente! Voluptates odio maxime cumque, amet commodi minima
      quam delectus consequatur recusandae ad fugiat itaque! Tempore error
      quibusdam nisi qui impedit voluptatem libero quaerat et delectus incidunt
      eius ab voluptas eveniet aperiam, molestiae, sequi animi nulla
      voluptatibus illum, modi dolores nemo laborum sit a? Tenetur commodi
      maiores nulla corrupti reprehenderit ducimus eaque officiis praesentium
      fugiat error neque unde ut eius sapiente saepe, quam hic beatae libero
      provident excepturi. Assumenda asperiores ea dignissimos soluta atque
      voluptatum laboriosam quod? Quisquam provident id quam deleniti dolores
      nihil, similique officiis omnis blanditiis ipsum porro numquam optio
      alias, iste eius veniam itaque animi! Cum nemo deleniti pariatur quia,
      quibusdam perferendis magni voluptatem aliquid officia aperiam facere
      aspernatur, ut soluta. Nemo ipsa ab perspiciatis assumenda deserunt ut
      ipsam corporis ad voluptas hic. Dolore tenetur beatae sed exercitationem,
      quisquam explicabo quis delectus nulla cupiditate ad ducimus error porro
      nam amet. Reiciendis omnis et mollitia facere reprehenderit dignissimos
      nesciunt, at incidunt vitae rerum pariatur eveniet similique. Nulla
      impedit commodi exercitationem eius saepe ab obcaecati provident rem
      alias, rerum explicabo ratione dolor ut ipsa officia repudiandae
      consequatur? Fugit quas, enim ea est praesentium incidunt, sapiente nobis
      temporibus nihil ratione, saepe aliquid numquam totam distinctio
      consequatur. Molestiae ducimus amet aliquam. Facilis tempore excepturi
      pariatur modi debitis quo! Culpa illo repellat consequatur placeat, fuga
      veniam eius dolor sunt facere eum voluptas est autem saepe asperiores
      error voluptate! Porro corporis vel praesentium similique, incidunt,
      tempora reiciendis minima ducimus, pariatur suscipit officiis non quo
      explicabo eius harum totam qui eaque eum eos? Officia dignissimos nostrum
      cum, alias beatae placeat voluptatem sed necessitatibus veritatis
      reprehenderit vel doloremque iure tenetur illum nemo magnam dicta quae,
      sunt, a inventore? Nobis, corrupti voluptatum modi doloremque, repellendus
      soluta vitae magnam obcaecati quae deserunt quis voluptatibus veniam hic
      necessitatibus! Hic minima neque fugiat eos iste explicabo, dicta
      veritatis at inventore, rem numquam ducimus autem maxime eligendi vitae?
      Vero, maxime repellat aliquid beatae incidunt qui blanditiis ad sapiente
      id, eaque impedit veritatis quo esse rem minima nobis ratione dolorum
      officia optio repudiandae earum omnis. Porro quo delectus ab ullam
      asperiores iure exercitationem quae, atque ratione sunt omnis voluptas
      laborum repellendus at tenetur quas totam ipsa consectetur nam sit,
      quibusdam unde quod repudiandae excepturi. Dolores sint est dolorem illo
      facilis mollitia quo culpa expedita consectetur? Dolore, sapiente
      necessitatibus voluptatum assumenda officia incidunt, eos explicabo nam
      consequuntur velit nihil alias consectetur veniam quis deleniti eligendi
      obcaecati accusantium minus! Consequuntur quos at nam quas labore ducimus,
      nihil quae! Pariatur possimus odit vel laborum labore ab dolore. Corporis
      dolor iure praesentium expedita voluptate eos, laboriosam mollitia odio
      illum similique ad asperiores. Adipisci, cupiditate odio. Harum ducimus
      tempora culpa repellendus inventore mollitia, nam beatae dolorum, corrupti
      natus iusto fugiat voluptas suscipit tempore. Asperiores quam quis impedit
      illum hic exercitationem porro, sequi a? Eligendi laborum in, quas minima
      doloremque error, officia exercitationem vero doloribus deleniti quidem
      sit corporis delectus nulla quo autem eaque cum temporibus totam! Nostrum
      illum voluptates vitae cumque incidunt assumenda perferendis atque quidem
      saepe id? Nesciunt autem dolor provident nam exercitationem similique
      eveniet libero non eius distinctio aspernatur saepe eum consequuntur, illo
      optio! Maiores voluptatem eos, aut libero autem corporis quos tempora
      veniam porro architecto voluptates nesciunt ut mollitia similique a
      perspiciatis minus culpa consectetur exercitationem consequatur quisquam
      debitis odit! Tempore, nesciunt aliquid eveniet voluptas sint ex nostrum
      tempora facilis distinctio quia ut architecto? Vel quo voluptate aliquid
      tempore, nobis, modi consequatur nemo ad sed illo eveniet, laboriosam
      numquam delectus. Quo nesciunt corrupti quos porro provident dignissimos
      itaque dolorem ex mollitia fugit. Odit, pariatur natus minus voluptas, nam
      dignissimos veritatis mollitia ea amet perspiciatis esse adipisci
      inventore consectetur labore, sequi ipsum corrupti sed. Asperiores
      voluptatem repellendus, rem totam fugit praesentium commodi expedita nobis
      omnis? Ex aut exercitationem accusantium repellendus ipsam officiis, iusto
      ad, nesciunt magni quam soluta veniam labore? Natus odit recusandae
      ducimus in sapiente eveniet. Vel at iste expedita nulla pariatur est
      cumque nostrum vero voluptatibus eaque nemo adipisci odit quidem libero
      error sint porro sit, dicta cupiditate soluta ab. Beatae harum cupiditate
      dolorum. Minima iure ipsa ab quaerat molestias esse quis maiores?
      Distinctio minima quisquam at voluptate recusandae, adipisci blanditiis
      nam ipsa totam sit reprehenderit odio vero dolorem laboriosam eveniet,
      magni facilis tenetur accusamus amet accusantium dolore nostrum fugiat.
      Magnam perspiciatis officiis perferendis at nisi rerum, quibusdam,
      consequuntur repellendus tempore sapiente tempora earum magni a. Expedita
      dicta nihil maxime nemo ex esse consequuntur impedit officiis molestias
      sit voluptatum in perspiciatis quo inventore dolorem, autem corrupti
      sequi! Aperiam ipsam perferendis incidunt numquam nobis, saepe accusamus
      eligendi eos, voluptas minima dolore fugiat, nihil porro officiis ratione
      explicabo inventore ducimus at neque sint alias ipsa ipsum aliquid eum.
      Optio placeat nemo quos maiores alias accusantium consequatur delectus
      illo. Assumenda ex magnam, voluptas voluptate tempora asperiores enim
      magni tempore fugiat quam culpa, quasi quis suscipit?
    </div>
  );
};

export default BlogContentComponent;
