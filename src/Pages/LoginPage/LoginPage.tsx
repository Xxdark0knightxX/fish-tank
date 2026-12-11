import { useEffect, useState } from "react";
import { LoginDetailContainer, LoginDetailContainerItem, LoginDetailContainerItemBanner, LoginDetailContainerItemBody, LoginDetailContainerItemBodyWrapper, LoginDetailContainerItemHeader, LoginFormBtn, LoginFormContainer, LoginFormHeader, LoginFormInput, LoginFormLabel, LoginFormLabelSpan, LoginPageMachineName, LoginSideCloseBtn, LoginSideContainer, LoginSideShowBtn } from "./LoginPage.styled";
import { useNavigate } from "react-router-dom";
//import { useAuth } from "../../GlobalStateZustand/useAuth";
import { CValidation, useAutoValidate } from "../../Hooks/useAutoValidate";

type TContent = {
  id: number;
  title: string;
  detail: string;
  link: string;
}

export default function LoginPage() {
  const [mechinName, setMechineName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const init = () => {
    (async () => {
      try {
        setIsLoading(true);

        const res = await fetch(`/initMechinName`);
        const data: string = await res.json();
        setMechineName(data);
        console.warn(data)
      }
      catch (err) {
        console.warn(err);
      }
      setIsLoading(false);
    })();
  }

  useEffect(init, []);
  return (
    <>
      <LoginDetailContainer>
        <LoginDetailContainerItemBanner>
          ระบบตู้ปลาอัฉริยะ
        </LoginDetailContainerItemBanner>
        <LoginPageMachineName>
          ชื่อเครื่อง 
          {
            isLoading ? "loading..." : mechinName
          }
        </LoginPageMachineName>
        {
          Array.from({ length: 10 }).map((_, i) => i + 1).map(x => <LoginDetailComponent key={x} id={x} title={`consectetur, adipisicing`} detail={""} link={""} />)
        }
        <LoginSideContainerComponent />
      </LoginDetailContainer>

    </>
  )
}

const LoginDetailComponent = ({ id, title, detail, link }: TContent) => {
  const [isShow, setIsShow] = useState(false);
  return (
    <>
      <LoginDetailContainerItem $isShow={isShow}>
        <LoginDetailContainerItemHeader onClick={() => setIsShow(prev => !prev)}>
          {id}: {title}
        </LoginDetailContainerItemHeader>
        <LoginDetailContainerItemBody>
          <LoginDetailContainerItemBodyWrapper>
            {detail}
            test over flow Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat et itaque officia voluptate eos accusamus perspiciatis ullam pariatur tempore. Iure nesciunt ullam nemo suscipit ea eveniet, ipsum quidem nobis odit! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Possimus vel, perspiciatis quidem, officia ipsum sequi eum libero nesciunt nihil dignissimos minima nisi illo repudiandae, quisquam magnam vero! Assumenda minima tenetur doloremque ipsam odio voluptatem facere ipsum quos impedit, incidunt, culpa dolorem. Inventore animi voluptas illo, provident amet incidunt pariatur praesentium, vel consectetur voluptates quia eaque? Laborum optio culpa cum, vel voluptatum quisquam aliquid. Quos alias explicabo facere incidunt assumenda saepe eius ullam cupiditate adipisci rerum odio enim, harum exercitationem maiores voluptatibus! Dolores tempore minus accusantium consequuntur ullam omnis recusandae ratione asperiores, debitis autem aut? Rerum dolores necessitatibus molestias error nisi quibusdam deserunt adipisci assumenda, excepturi totam incidunt qui suscipit itaque cumque nesciunt, sit mollitia eos accusamus. Ut voluptate doloribus iusto dolorum numquam suscipit natus placeat repellendus accusantium praesentium. Quos velit suscipit officia, temporibus sunt explicabo ipsum porro asperiores, obcaecati cumque veritatis ipsam aperiam! Doloremque eveniet excepturi debitis, eaque maiores exercitationem, id vel pariatur odit quia necessitatibus inventore distinctio error modi cumque reprehenderit dolore nulla rerum. Vel consectetur voluptate minima sequi sint minus fugiat excepturi voluptatum doloremque. Incidunt molestiae quam ratione quidem rerum praesentium reprehenderit, aperiam quod ex. Libero quia praesentium officiis harum nobis doloribus fuga consectetur, repellat, quam porro commodi tempora recusandae sed delectus ea saepe illo debitis iusto! Quos eos ducimus cupiditate ratione alias laudantium molestias adipisci. Explicabo quod placeat sit ipsa. Accusantium rem, distinctio, obcaecati, atque ipsa voluptatem quasi ex ullam expedita nobis incidunt exercitationem vitae pariatur asperiores ea? Nemo ipsum recusandae dolores, aperiam sed explicabo ullam repellendus tempora reprehenderit vitae sapiente quas voluptatum eum impedit fugit nisi sit excepturi omnis pariatur! Tempore minima beatae illum deserunt delectus sequi voluptatibus illo blanditiis officia ducimus! Sequi cum pariatur veniam temporibus? Delectus quod dignissimos est illum eos, tempore perferendis amet vel sit veniam voluptatem molestias, maxime ex id. Officiis mollitia ducimus illum assumenda dolore nihil exercitationem sapiente earum! Libero vero architecto, laboriosam deleniti corporis, adipisci, minus labore perspiciatis tenetur itaque quis quaerat fugit eos a sunt accusantium dignissimos consectetur perferendis blanditiis asperiores? Earum optio vero magnam quibusdam totam consequatur adipisci possimus natus minus perferendis, quisquam quis, hic vitae obcaecati tenetur, sapiente ab dolorum ducimus similique. Tenetur, a exercitationem ratione dignissimos nostrum assumenda quas sunt commodi explicabo consequatur obcaecati numquam at nam sit repudiandae amet voluptas quae magnam, nulla quasi esse molestiae fugit quo? Molestiae illum dicta quis repudiandae nulla pariatur, nostrum doloribus molestias iure dolorum voluptatum atque numquam tempore explicabo similique doloremque! Consequatur optio nobis maiores. Veniam eum sed excepturi, asperiores soluta odio tempora labore quos! Est eos iure dolorum unde incidunt consectetur placeat odit! Repudiandae sapiente numquam consequatur quia, distinctio voluptatum sint minus non omnis iusto maiores tenetur beatae quod aut iste. Veniam dolores repellendus obcaecati quis modi? Quaerat maxime unde repellat inventore amet itaque pariatur, deserunt labore tempore officia culpa! Modi beatae atque enim tenetur sapiente ad suscipit. Ducimus assumenda repellendus excepturi iste quo hic fugiat iure cumque maxime, quam dolore alias aliquam sunt vitae ipsam quaerat nam eius similique natus. Culpa perferendis distinctio ipsum odio commodi ea rerum, omnis nihil repellat natus corporis, magni nemo assumenda molestiae quaerat cum tenetur iste saepe, eaque sunt reiciendis illum soluta. Quaerat voluptas modi quos molestiae voluptate quidem illum quas tempore mollitia id accusamus nemo, officia earum ducimus ea eos repellat cum ut ipsum quibusdam vel a dolorem necessitatibus ullam. Tempora omnis ipsam quasi sed in inventore quam fugit dignissimos quod voluptas, laudantium corrupti molestias temporibus earum corporis dolore hic incidunt at repellat neque, dolor asperiores, mollitia ea aut! Eius ipsam necessitatibus ratione deleniti dolore alias recusandae reprehenderit minus natus! Magni expedita quos, explicabo ad culpa nostrum, consectetur vel provident, esse animi exercitationem! Dignissimos quasi expedita cum atque, accusamus perferendis sint adipisci eius qui sequi pariatur, architecto culpa enim alias consequuntur! Sunt sed incidunt adipisci, aperiam amet repudiandae ipsam nulla at recusandae commodi, ipsa distinctio architecto molestias earum ab illo. Sequi architecto provident natus hic eligendi neque dolorum obcaecati cumque. Cupiditate architecto, saepe harum incidunt, dolore ullam magnam accusantium similique illo provident corrupti iusto! Dicta maiores optio id nisi minus unde aut recusandae nobis tempore dolores alias sint, facilis neque animi nam perferendis debitis suscipit reprehenderit quis? Maiores dolor iure perferendis nam totam nobis aliquid, vero alias omnis, architecto culpa repudiandae tenetur placeat eaque? Eos, suscipit laborum rerum iste molestias rem dolore labore nemo explicabo adipisci perspiciatis sed modi nihil tempore dolorum voluptatem reiciendis deleniti quod possimus, quam sequi voluptas sint quis maiores. Doloremque unde minima adipisci itaque, fuga, distinctio quae eos deleniti facilis accusantium voluptatibus temporibus dolor est saepe, sunt dicta sit? Quo temporibus repellendus sed, voluptas ea excepturi! Aliquam ipsam quo magnam eum corrupti minus ea? Minima voluptates corporis at, reiciendis saepe exercitationem alias dolor consectetur amet fugit blanditiis laboriosam, accusantium esse numquam ipsa iusto quaerat explicabo ad aperiam magnam? Corrupti fuga ipsum id omnis quod harum quia obcaecati. Nesciunt earum porro repellendus, libero ipsum facere quia dolorem necessitatibus in natus suscipit ab. Possimus esse accusantium accusamus magni aliquid dolorem! Alias fuga quos optio magni laboriosam maiores minus, temporibus cum. Inventore facilis animi harum deserunt a at iusto fugit earum sint quisquam alias, est maxime enim. Fugit illo facere tenetur rerum architecto vitae eum quasi quidem. Sed, blanditiis corrupti. Facilis adipisci explicabo autem consequuntur quis accusantium voluptatum commodi vitae necessitatibus, debitis quaerat recusandae optio praesentium itaque magni. Velit earum consequatur quidem laudantium? Quidem aspernatur, reiciendis temporibus quod veniam maiores sunt ab atque sequi praesentium? Sit ratione fuga obcaecati odit debitis eius. Totam praesentium, facilis amet quae id, ad iusto laboriosam, voluptatem minus reprehenderit consectetur dicta minima. Delectus quo minus illo unde consequatur velit amet reprehenderit molestiae libero modi, architecto a suscipit reiciendis sequi rem numquam perferendis odit omnis corporis similique accusamus. Necessitatibus deleniti libero adipisci reprehenderit consequatur esse quibusdam omnis maiores, tenetur quidem soluta nisi voluptatum quaerat pariatur quis, accusantium minus? Saepe, modi quisquam cum explicabo officia, nihil quod excepturi dolorum nulla reiciendis libero iure similique at fugiat eveniet delectus voluptates laborum. Ab, saepe soluta? Eos odit blanditiis possimus dignissimos ut, laudantium quam facilis dolores inventore animi a et.
            <a href={link} target="_blank">ดูวีดีโอตัวอย่าง</a>
          </LoginDetailContainerItemBodyWrapper>
        </LoginDetailContainerItemBody>
      </LoginDetailContainerItem>
    </>);
}

const LoginSideContainerComponent = () => {
  const [isShow, setIsShow] = useState(true);
  const navigate = useNavigate();
  //const loginAsync = useAuth(x => x.loginAsync);

  const userName = useAutoValidate(new CValidation().MinLength(6, "ขั้นต่ำ 6 ตัวอักษร").MatchRegX("^[a-zA-Z0-9@_#%&]*$", "ตัวอักษรที่รองรับ A-Z a-z 0-9 @_#%&"));
  const password = useAutoValidate(new CValidation().MinLength(6, "ขั้นต่ำ 6 ตัวอักษร").MatchRegX("^[a-zA-Z0-9@_#%&]*$", "ตัวอักษรที่รองรับ A-Z a-z 0-9 @_#%&"));

  const clickLogin = () => {
    //loginAsync();
    navigate("/auth");
  }
  return (
    <>
      <LoginSideContainer $isShow={isShow}>
        <LoginSideCloseBtn onClick={() => setIsShow(prev => !prev)}>
          ปิด
        </LoginSideCloseBtn>
        <LoginFormContainer>
          <LoginFormHeader>Login</LoginFormHeader>
          <LoginFormLabelSpan></LoginFormLabelSpan>
          <LoginFormLabel>ชื่อผู้ใช้งาน</LoginFormLabel>
          <LoginFormInput placeholder="user name" value={userName.value} onChange={(e) => userName.setValue(e.target.value)} />
          <LoginFormLabelSpan>{userName.error}</LoginFormLabelSpan>
          <LoginFormLabel>รหัสผ่าน</LoginFormLabel>
          <LoginFormInput placeholder="password" value={password.value} onChange={(e) => password.setValue(e.target.value)} />
          <LoginFormLabelSpan>{password.error}</LoginFormLabelSpan>
          <LoginFormBtn onClick={clickLogin}>
            เข้าสู่ระบบ
          </LoginFormBtn>
          <LoginFormLabelSpan>ลืมรหัส กดปุ่มรีเซ็ตที่เครื่องแล้วใช้รหัสเริ่มต้น</LoginFormLabelSpan>
        </LoginFormContainer>
        <LoginSideShowBtn onClick={() => setIsShow(prev => !prev)}>
          Login
        </LoginSideShowBtn>
      </LoginSideContainer>
    </>);
}