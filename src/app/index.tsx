import { Text, View } from "react-native";

import Engage from "../custom/Sprout1/Engagement_Loop.jsx"
import Interactive_Screen from "../custom/Sprout2/Interactive_Screen.jsx"
import Diagnosis from "../custom/Sprout3/Diagnosis.jsx"
import Camera from "../custom/Sprout4/Camera.jsx"

export default function Index() {
   return (
     <View
       style={{
         flex: 1,
         justifyContent: "center",
        alignItems: "center",
         backgroundColor: "lightyellow",
       }}
     >
      {/* <Engage/> */}
      {/* <Interactive_Screen/> */}
      {/* <Diagnosis/> */}
      <Camera/>
    </View>
   );
 }
