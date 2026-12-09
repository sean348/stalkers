import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";

export default function Forum() {

  const pin = useGameStore((state) => state.pin);

  const messagesPlaceholder = [
    { id: "msg1", username: "cashin9873", text: " alsdjfhalkd f lkajhsdf lkjh asfdkjh lkjahljdshfl. ljahsdflkjh asdlfkjh alkjdhfalk" },
    { id: "msg2", username: "moneychains43", text: "akjdfh lkasdjhflkj alkj alsdkjhfal alkjhd flkajshd lkjh asdflk l alkjh dsflakjha lkjhads flkjasdf lkjh aldkfjhl"},
    { id: "msg3", username: "asd;flkj", text: "asdlkfj ;l asd;fkj;als d; ;ladskfj ;lkajds f;kh adflkjhlas dfh ;aslkjdf;alskf;lkh;lfkjaf;l ads ;lkjdafs ; asd;lfj asd ; jaf d;lakj"},
    { id: "msg4", username: "qpwoeiru", text: "as;dlkfj adklsfh lkasdjfh. laksdjfh lkjahdsf. asdflkhj alskdfjh alkjsdhf lkajhsd f;khjad f;lkahs d;fkjh as;dkf lkasjhfd ;kjahd f"},
    { id: "msg5", username: "pjanetheace50", text: "selling my car!", fileId: "file_patrick_jane_car"},
    { id: "msg6", username: "z.x,cmn", text: "zx,mcnvb xc zv,mb cxv,mnb zxc,mnb zcxm,v zxcmnb zxcvmnb ,zcvmb ,zmnb ,mxcnb c,mb ,mz"}
  ];
    
  return (
    <View style={global.browserContentContainer}>
      {/* Heading */}
      <Text style={global.heading}>FORUM</Text>

      {/* Messages */}
      <ScrollView>
        {messagesPlaceholder.map((message) => {
          const file = caseData.files.find((file) => file.id === message.fileId);

          return (
            <View style={global.forumContainer} key={message.id}>
              <View style={global.forumMessageContainer}>
                <Text style={[global.forumMessage, global.bodySmall]}>@{message.username}</Text>
                <Text style={[global.forumMessage, global.bodySmall]}>{message.text}</Text>

                {file && (
                  <View style={global.postContainer}>
                    {/* placeholder image description */}
                    <View style={global.postImagePlaceholder}>
                      <Text style={global.bodySmall}>{file.description}</Text>
                    </View>
                    {/* image caption */}
                    <Pressable style={global.button} onPress={() => pin(file.id)}>
                      <Text style={global.bodySmall}>Download</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            </View>
          )
        })}
      </ScrollView>
    </View>
  );
};